import { useState, useEffect } from "react";
import { QuizContext } from "./QuizContext";
import { Outlet, useParams } from "react-router-dom";
const apiUrl = import.meta.env.VITE_API_URL;

export default function QuizProvider() {
    const [quiz, setQuiz] = useState({});
    const [error, setError] = useState("");
    const {quizId} = useParams();

    useEffect(() => {
        const fetchQuiz = async () => {
            try{
                const response = await fetch(`${apiUrl}/api/v1/quizzes/${quizId}`)

                const data = await response.json()

                if(!response.ok) {
                    setError(data.message)
                    throw Error(data.error)
                }

                setQuiz(data)
            }catch(err){
                console.log(err)
            }
        }
        fetchQuiz();
    }, [quizId]);


    return (
        <>
        {error && <p>{error}</p>}
        <QuizContext.Provider value={quiz}>
            <Outlet/>
        </QuizContext.Provider>
        </>
    )
}
