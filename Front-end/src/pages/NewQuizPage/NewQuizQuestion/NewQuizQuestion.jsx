import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styles from "./newQuestion.module.scss";
import StimuliInput from "./components/StimuliInput/StimuliInput";
import SelectCorrectAnswer from "./components/selectCorrectAnswer/SelectCorrectAnswer";
import { useAuth } from "@/hooks/useAuth";
const apiUrl = import.meta.env.VITE_API_URL;

export function NewQuizQuestion() {
  const { quizId, index } = useParams();
  const { accessToken } = useAuth();
  const navigate = useNavigate();
  //states:
  //quiz elements
  const [questionType, setQuestionType] = useState("");
  const [questionText, setQuestionText] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState("");
  //artifact files
  const [artifact1, setArtifact1] = useState(null);
  const [artifact2, setArtifact2] = useState(null);
  //if artifact is Ai:
  const [isAi1, setIsAi1] = useState(false); // checkbox for artifact1
  const [isAi2, setIsAi2] = useState(false); // checkbox for artifact2

  //explainations:
  const [technical, setTechnical] = useState("");
  const [considerations, setConsiderations] = useState("");

  const [required, setRequired] = useState(false);
  const [error, setError] = useState("");


  useEffect(() => {
    if (
      questionType &&
      questionText &&
      correctAnswer &&
      artifact1 &&
      technical
    ) {
      setRequired(true);
    } else {
      setRequired(false);
    }
  }, [questionType, questionText, correctAnswer, artifact1, technical]);

  const handleSubmit = async () => {

    //array of artifacts add if aigenerated(true or false), check if questionType is "selectAi", if so add second artifact:
    const artifacts = [
      artifact1 ? { ...artifact1, aiGenerated: isAi1 } : null,
      questionType === "selectAi" && artifact2
        ? { ...artifact2, aiGenerated: isAi2 }
        : null,
    ].filter(Boolean);

    //question to quiz:
    const payload = {
      question: {
        questionType: questionType,
        questionText: questionText,
        correctAnswer: correctAnswer,
        artifacts: artifacts,
        explaination: {
          technical: technical,
          considerations: considerations,
        },
      },
    };

    try {
      const response = await fetch(
        `${apiUrl}/api/v1/quizzes/${quizId}/question/new`,
        {
          method: "PATCH",
          headers: {
            authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.error);
        throw Error("failed to submit question.");
      }

      console.log(data);
      return true;
    } catch (err) {
      console.log(err);
      return false;
    }
  };

  //reset states when form is submitted:
  const resetForm = () => {
    setQuestionType("");
    setQuestionText("");
    setCorrectAnswer("");
    setArtifact1(null);
    setArtifact2(null);
    setIsAi1(false);
    setIsAi2(false);
    setTechnical("");
    setConsiderations("");
    setRequired(false);
    setError("");
  };

  const addQuestion = async () => {
    const success = await handleSubmit();

    if (success) {
      resetForm()
      navigate(`/new-quiz/${quizId}/question/${parseInt(index) + 1}`);
    }
  }

  const publishQuiz = async () => {
    const success = await handleSubmit();

    if (success) {
      resetForm()
      navigate("/dashboard");
    }
  }

  return (
    <div className={styles.card}>
      <h2>Question {index}</h2>
      <div>
        <label htmlFor="questionType">
          {" "}
          Select question Type:
          <select
            name="questionType"
            value={questionType}
            onChange={(e) => setQuestionType(e.target.value)}
          >
            <option value="" disabled>
              Select a question type
            </option>
            <option value="isAi">Is stimuli Ai generated?</option>
            <option value="selectAi">Select AI generated stimuli</option>
          </select>
        </label>
        {questionType && (
          <div>
            <label htmlFor="questionText">
              Question text:
              <input
                type="text"
                onChange={(e) => setQuestionText(e.target.value)}
              />
              <StimuliInput
                type={questionType}
                artifact1={artifact1}
                artifact2={artifact2}
                setArtifact1={setArtifact1}
                setArtifact2={setArtifact2}
                isAi1={isAi1}
                isAi2={isAi2}
                setIsAi1={setIsAi1}
                setIsAi2={setIsAi2}
              />
            </label>
            <label htmlFor="correctAnswer">
              {" "}
              Select the correct Answer
              <SelectCorrectAnswer
                type={questionType}
                correctAnswer={correctAnswer}
                setCorrectAnswer={setCorrectAnswer}
              />
            </label>
          </div>
        )}
        {correctAnswer && (
          <>
            <label htmlFor="technical">
              {" "}
              Add a technical explanation:
              <input
                name="technical"
                type="text"
                onChange={(e) => setTechnical(e.target.value)}
              />
            </label>
            <label htmlFor="considerations">
              {" "}
              Add considerations:
              <input
                name="considerations"
                type="text"
                onChange={(e) => setConsiderations(e.target.value)}
              />
            </label>
          </>
        )}


      </div>
      {error && <p>{error}</p>}
      {required && (
        <div className={styles.buttons}>
          <button type="button" onClick={addQuestion}>Add Question</button>
          <button type="button" onClick={publishQuiz}>publish quiz</button>
        </div>
      )}
    </div>
  );
}
