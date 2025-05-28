import { useContext, useState } from "react";
import { QuizContext } from "../../../context/QuizContext";
import Button from "../../../components/Button/Button";
import { useNavigate, useParams } from "react-router-dom";
<<<<<<< HEAD
||||||| 50ce543
import { QuizContext } from "@/context/QuizContext";
import Button from "@/components/Button/Button";
=======
import { InactivityRedirect } from "../../../hooks/inactivity";
import { QuizContext } from "@/context/QuizContext";
import Button from "@/components/Button/Button";
>>>>>>> merge-main-slay


const apiUrl = import.meta.env.VITE_API_URL;

export default function QuizFront() {
    const quiz = useContext(QuizContext)
    const navigate = useNavigate();
    const { quizId } = useParams();
    
    const [error, setError] = useState("");
 

    //start a user session and reroute to first question:
    const handleStartQuiz = async () => {
        try{
            //quiz user is taking and time started:
            const payload = {
                quizId: quizId,
                startTime: Date.now(),
                status: "active"
            }

            const response = await fetch(`${apiUrl}/api/v1/session/new`, {
                method: "POST",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify(payload)
            })

            const data = await response.json();

            if(!response.ok){
                setError(data.message)
                throw Error(data.error || "Failed to start session");
            }
            console.log(data)
            navigate(`session/${data._id}/question/1`);
        }catch(err){
            console.log(err);
        }
    }

    if(quiz?.cover){
        return (
        <div className="cover">
<<<<<<< HEAD
            <h1>{quiz?.cover?.title}</h1>
            {/*Cover image, set a fallback image if getting image fails */}
            <img 
            src={`${apiUrl}/${quiz?.cover?.img?.path}`} 
            alt={quiz.cover.img.name}
            onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/carlos.jpg";
            }}
            />
            <p>{quiz.cover.description}</p>
            <Button onClick={() => console.log("click")} title={"Start Quiz"}/>
||||||| 50ce543
        <h1>{quiz?.cover?.title}</h1>
        {/*Cover image, set a fallback image if getting image fails */}
        <img 
        src={`${apiUrl}/${quiz?.cover?.img?.path}`} 
        alt={quiz.cover.img.name}
        onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/carlos.jpg";
        }}
        />
        <p>{quiz.cover.description}</p>
        <Button onClick={() => console.log("click")} title={"Start Quiz"}/>
=======
        <h1>{quiz?.cover?.title}</h1>
        {/*Cover image, set a fallback image if getting image fails */}
        <img 
        src={`${apiUrl}/${quiz?.cover?.img?.path}`} 
        alt={quiz.cover.img.name}
        onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/carlos.jpg";
        }}
        />
        <p>{quiz.cover.description}</p>
        <p>By clicking 'Start Quiz' you agree to your data being recorded, used in academic research, and potentially presented in an aggregated form to an audience.
            Personal data - anything that allows us to uniquely identify you as a parson - will <strong>not</strong> be recorded.
        </p>
        <Button onClick={handleStartQuiz} title={"Start Quiz"}/>
        
        {error && <p>{error}</p>}
>>>>>>> merge-main-slay
        </div>

        
    )
    }
    return <p>Loading...</p>
}