import { useContext, useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "../../../components/Button/Button";
import { QuizContext } from "../../../context/QuizContext";
import { InactivityRedirect } from "../../../hooks/inactivity";
import { ArtifactRender } from "../../../components/ArtifactRender/ArtifactRender";
import LoadingSpinner from "@/components/LoadingSpinner";
import styles from "./quizQuestion.module.scss";

const apiUrl = import.meta.env.VITE_API_URL;
//TODO:
//display if correct or false
//revert to front page when inactive (set session status to abandoned)
//keep answers on reload? use localstorage and useEffect
//

export default function QuizQuestion() {
  const quiz = useContext(QuizContext);
  const { quizId, sessionId, questionIndex } = useParams();
  const navigate = useNavigate();

  //states:
  const [error, setError] = useState("");
  const [question, setQuestion] = useState(null);
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [questionType, setQuestionType] = useState("");
  const [feedback, setFeedback] = useState(false);
  const [explaination, setExplaination] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);

  //set inactivity timer:
  InactivityRedirect(sessionId, quizId);

  useEffect(() => {
    let index = Number(questionIndex - 1);

    const stored = localStorage.getItem("answeredQuestions");
    if (stored) {
      const parsed = JSON.parse(stored);
      setAnsweredQuestions(parsed);

      const current = String(questionIndex);
      if (parsed.includes(current)) {
        setAnswered(true);
      } else {
        setAnswered(false);
      }
    } else {
      setAnswered(false);
    }

    if (quiz?.questions) {
      setQuestion(quiz.questions[index]);
      setCorrectAnswer(quiz.questions[index].correctAnswer);
      setQuestionType(quiz.questions[index].questionType);
      setExplaination(quiz.questions[index].explaination);

      if (quiz.feedback === "afterQuestion") {
        setFeedback(true);
      }
    } else {
      setQuestion(null);
      setCorrectAnswer("");
      setExplaination(null);
    }
  }, [questionIndex, quiz]);

  //when a participant answers:
  const handleAnswer = async (answer) => {
    try {
      if (!question) {
        console.warn("Question has not Loaded yet");
        return;
      }

      setAnswered(true);
      setAnsweredQuestions((prev) => {
        const updated = [...prev, String(questionIndex)];
        //also store in localstorage:
        localStorage.setItem("answeredQuestions", JSON.stringify(updated));
        return updated;
      });

      //initialize variable
      let isCorrect;

      //check is answer is correct:
      if (answer == correctAnswer) {
        isCorrect = true;
      } else {
        isCorrect = false;
      }

      //payload to API:
      const payload = {
        questionId: question._id,
        selectedAnswer: answer,
        isCorrect: isCorrect,
        timetaken: Date.now(),
      };
      console.log("payload:", payload);
      const response = await fetch(
        `${apiUrl}/api/v1/session/${sessionId}/answer`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message);
        throw Error(data.error || "failed to add answer");
      }

      console.log(data.message);
    } catch (err) {
      console.log(err);
    }
  };

  //next page:
  const nextPage = () => {
    if (questionIndex >= quiz.questions.length) {
      navigate(`/quizzes/${quizId}/session/${sessionId}/demographics`);
    } else {
      navigate(
        `/quizzes/${quizId}/session/${sessionId}/question/${
          parseInt(questionIndex) + 1
        }`
      );
    }
  };

  //previous page:
  const previousPage = () => {
    if (questionIndex <= 1) {
      return;
    } else {
      navigate(
        `/quizzes/${quizId}/session/${sessionId}/question/${
          parseInt(questionIndex) - 1
        }`
      );
    }
  };

  //if question has loaded: else display loading spinner
  return question ? (
    <div className={styles.page}>
      <p className={styles.subtitle}>
        Question {questionIndex} of {quiz.questions.length}
      </p>
      <h1 className="title">{question.questionText}</h1>
      {questionType == 'isAi' && <p>Is it AI?</p>}
      {questionType == 'selectAi' && <p>Which is AI</p>}
      <div className={styles.container}>
        {question.artifacts.map((item, index) => (
          <div className={styles.artifactcell} key={item._id}>
            {/* <h3>Artifact: {index + 1}</h3> */}
            <div className={styles.artifact}>
            <ArtifactRender artifact={item} />
            </div>
          </div>
        ))}
      </div>
      {!answered && (
        <>
          {questionType == "selectAi" && (
            <div className={styles.answer_btns}>
              <Button
                onClick={() => handleAnswer("Artifact1")}
                title={"Artifact 1"}
              />
              <Button
                onClick={() => handleAnswer("Artifact2")}
                title={"Artifact 2"}
                variant="border"
              />
            </div>
          )}
          {questionType === "isAi" && (
            <div className={styles.answer_btns}>
              <Button onClick={() => handleAnswer("true")} title={"True"} />
              <Button onClick={() => handleAnswer("false")} title={"False"} variant="border" />
            </div>
          )}
        </>
      )}
      
      {correctAnswer && answered && <p> Correct Answer was: {correctAnswer}</p>}

      {feedback && answered && (
        <div>
            <h3>Explaination:</h3>
          <p>{explaination?.technical}</p>
            <h3>Consideration:</h3>
          <p>{explaination?.considerations}</p>
        </div>
      )}
      {answered && (
        <div className={styles.nav_btns}>
          <Button onClick={previousPage} title={"Previous"} />
          <Button onClick={nextPage} title={"Next"} variant="border" />
        </div>
      )}

      {error && <p>{error}</p>}
    </div>
  ) : (
    <LoadingSpinner />
  );
}
