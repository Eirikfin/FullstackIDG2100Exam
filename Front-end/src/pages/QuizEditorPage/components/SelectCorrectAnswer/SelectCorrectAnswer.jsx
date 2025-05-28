// import { useState } from "react"
import styles from "./SelectCorrectAnswer.module.scss";

export default function SelectCorrectAnswer({type, correctAnswer, setCorrectAnswer}){

    //single artifact, just true or false
    if (type === "isAi") return (
        <select name="questionAnswer" value={correctAnswer} required onChange={(e) => setCorrectAnswer(e.target.value)}>
            <option value="" disabled></option>
            <option value="true">True</option>
            <option value="false">False</option>
        </select>
    )

    // two artifacts, select one
    if (type === "selectAi") return (
        <>
        <div className={styles.container}>
            <div>
                <label>Artifact 1
                    <input type="radio"
                        name="questionAnswer"
                        value="Artifact1"
                        onChange={(e) => setCorrectAnswer(e.target.value)}
                        checked={correctAnswer === "Artifact1"}
                    />
                </label>
            </div>
            <div>
                <label>Artifact 2
                    <input type="radio"
                        name="questionAnswer"
                        value="Artifact2"
                        onChange={(e) => setCorrectAnswer(e.target.value)}
                        checked={correctAnswer === "Artifact2"}
                    />
                </label>
            </div>
        </div>
        {/* {correctAnswer && <p>{correctAnswer}</p>} */}
        </>
    )

    return (<p></p>)
}