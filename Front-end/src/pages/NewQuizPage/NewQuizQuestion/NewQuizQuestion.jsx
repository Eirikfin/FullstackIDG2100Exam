import { useParams } from "react-router-dom";
import styles from "./newQuestion.module.scss";
import { useState } from "react";
import StimuliInput from "../../../components/StimuliInput/StimuliInput"

export function NewQuizQuestion() {
    const {quizId, index} = useParams();

    const [questionType, setQuestionType] = useState("");
    const [questionText, setQuestionText] = useState("");

    return (
        <div className={styles.card}>
            <h2>Question {index}</h2>
            <form>
                <label htmlFor="questionType"> Select question Type:
                    <select name="questionType"  value={questionType} onChange={(e) => setQuestionType(e.target.value)}>
                            <option value="" disabled>Select a question type</option>
                            <option value="isAi">Is stimuli Ai generated?</option>
                            <option value="selectAi">Select AI generated stimuli</option>
                    </select>
                    {questionType && (
                        <label htmlFor="questionText">Question text:
                            <input type="text" onChange={(e) => setQuestionText(e.target.value)}/>
                            <StimuliInput type={questionType}></StimuliInput>
                        </label>
                    )}
                </label>
            </form>


        </div>


    )
}