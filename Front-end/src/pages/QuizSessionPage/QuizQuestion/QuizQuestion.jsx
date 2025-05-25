import { useContext, useState, useEffect } from "react"
import Button from '../../../components/Button/Button';
import { QuizContext } from "../../../context/QuizContext";
import { useParams } from "react-router-dom";
import { ArtifactRender } from "../../../components/ArtifactRender/ArtifactRender";
import styles from "./quizQuestion.module.scss";

const apiUrl = import.meta.env.VITE_API_URL;


export default function QuizQuestion() {
    
    const quiz = useContext(QuizContext);
    const { questionIndex } = useParams();
    
    const [question, setQuestion] = useState(null);
    const [correctAnswer, setCorrectAnswer] = useState("");
    const [questionType, setQuestionType] = useState("");
    const [explaination, setExplaination] = useState(null);

    useEffect(() => {
        let index = Number(questionIndex - 1)
       
        if (quiz?.questions) {
        setQuestion(quiz.questions[index]);
        setCorrectAnswer(quiz.questions[index].correctAnswer);
        setQuestionType(quiz.questions[index].questionType);
        setExplaination(quiz.questions[index].explaination);
        } else {
            setQuestion(null);
            setCorrectAnswer("");
            setCorrectAnswer("");
            setExplaination(null);
        }

    }, [questionIndex, quiz])

    const handleAnswer = async () => {

    }



    return question ?(
        <div>
        <p>question {questionIndex} out of {quiz.questions.length}</p>
        <h1>{question.questionText}</h1>
        <p>{questionType}</p>
        <div className={styles.container}>
        {question.artifacts.map((item, index) => (
            <div key={item._id}>
            <h3>Artifact: {index + 1}</h3>
            <ArtifactRender artifact={item}/>
            </div>
        ))}
        </div>

        {questionType == "selectAi" && (
            <div>
                <Button onClick={() => console.log("Click")} title={"Artifact 1"}/>
                <Button onClick={() => console.log("Click")} title={"Artifact 2"}/>  
            </div>
        )}
        {questionType === "isAi" && (
            <div>
                <Button onClick={() => console.log("Click")} title={"True"}/>
                <Button onClick={() => console.log("Click")} title={"False"}/>  
            </div>
        )}
        {correctAnswer && <p>{correctAnswer}</p>}
        
        {explaination && (
            <div>
                <p>{explaination?.technical}</p>
                <p>{explaination?.considerations}</p>
            </div>
        )}

       </div>
    ) : (
        <p>Loading...</p>
    )
}