
import { useNavigate, useParams } from "react-router-dom";
import { InactivityRedirect } from "../../../hooks/inactivity"
import { useEffect, useState, useContext } from "react";
import { QuizContext } from "../../../context/QuizContext";
import styles from './sessionResult.module.scss';
import Button from "../../../components/Button/Button";
const apiUrl = import.meta.env.VITE_API_URL;
import SessionEmail from "./ResultEmail";

export default function SessionResult() {
    //states
    const [error, setError] = useState("");
    const [sessionResult, setSessionResult] = useState({})
    const [questions, setQuestions] = useState([]);
    const [averageResult, setAverageResult] = useState({});
    //variables:
    const { quizId, sessionId } = useParams();
    const quiz = useContext(QuizContext);
    const navigate = useNavigate();


    //effects:
    //getting answers
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`${apiUrl}/api/v1/session/${sessionId}/result`)

                const data = await response.json();

                if (!response.ok) {
                    setError(data.message);
                    throw Error(data.error || "failed to fetch results");
                }
                console.log(data);
                setSessionResult(data);
            } catch (err) {
                console.log(err)
            }
        }

        fetchData();
    }, [sessionId]);

    //set questions
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`${apiUrl}/api/v1/session/${sessionId}/result`)

                const data = await response.json();

                if (!response.ok) {
                    setError(data.message);
                    throw Error(data.error || "failed to fetch results");
                }
                console.log(data);
                setSessionResult(data);
            } catch (err) {
                console.log(err)
            }
        }

        fetchData();
    }, [sessionId]);

    //setting avarage results:
    useEffect(() => {
        const fetchData = async () => {
            try{
                const response = await fetch(`${apiUrl}/api/v1/session/all/quiz/${quizId}`);

                const data = await response.json();

                if(!response.ok){
                    setError(data.message)
                    throw Error(data.error || "failed to get session average")
                }

                setAverageResult(data)
            }catch(err){
                console.log(err)
            }
        }
        fetchData();
    }, [quizId])

    //set inactivity timer:
    InactivityRedirect(sessionId, quizId);
    return (
        <div>
        <h1>Results</h1>
        {sessionResult && (
        <main>
          <div>
            <p>you got {sessionResult.correctAnswers} out of {sessionResult.totalAnswers} questions correct.</p>
            <p>Average score was {averageResult?.averageScore}% out of {averageResult?.participants} participants.</p>
            <p>Time taken to finish: {sessionResult.totalTime} seconds.</p>
          </div>
          {sessionResult.answers?.map((answer, index) => {
            const question = questions[index];

                        return (

                            <div className={styles.card} key={index}>

                                <h2>Question {index + 1}: {question?.questionText || "question not found"}</h2>
                                <p>Selected Answer: {answer.selectedAnswer}</p>
                                <p>Correct: {String(answer.isCorrect)}</p>
                                <h3>Technical explaination:</h3>
                                <p>{question?.explaination?.technical}</p>
                                <h3>Consideration</h3>
                                <p>{question?.explaination?.considerations}</p>
                                <p>Time taken: {answer.timetaken} seconds.</p>
                            </div>
                        )
                    }
                    )}
                    <div>
                        <SessionEmail />
                    </div>
                    <Button onClick={() => navigate("/quizzes")} title={"Return to Quiizes"} />
                </main>
            )}
        </div>
    )
}