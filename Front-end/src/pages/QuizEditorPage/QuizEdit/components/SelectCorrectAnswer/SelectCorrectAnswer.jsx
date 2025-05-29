import styles from "./SelectCorrectAnswer.module.scss";

export default function SelectCorrectAnswer({ type, correctAnswer, setCorrectAnswer, isClosed, id }) {
    //single artifact, just true or false
    if (type === "isAi") return (
        <select
        name={`${id}-questionAnswer`}
        value={correctAnswer}
        required
        onChange={(e) => setCorrectAnswer(e.target.value)}
        disabled={isClosed}
        >
            <option value="" disabled hidden>
                Choose
            </option>
            <option value="true">True</option>
            <option value="false">False</option>
        </select>
    );

    // two artifacts, select one
    if (type === "selectAi") return (
        <div className={styles.container}>
            <label htmlFor={`${id}-artifact1`} className={styles.label}>
                <input
                    type="radio"
                    id={`${id}-artifact1`}
                    name={`${id}-questionAnswer`}
                    value="Artifact1"
                    onChange={(e) => setCorrectAnswer(e.target.value)}
                    checked={correctAnswer === "Artifact1"}
                    disabled={isClosed}
                />
                Artifact 1
            </label>
            <label htmlFor={`${id}-artifact2`} className={styles.label}>
                <input
                    type="radio"
                    id={`${id}-artifact2`}
                    name={`${id}-questionAnswer`}
                    value="Artifact2"
                    onChange={(e) => setCorrectAnswer(e.target.value)}
                    checked={correctAnswer === "Artifact2"}
                    disabled={isClosed}
                />
                Artifact 2
            </label>
        </div>
    );

    // fallback empty content
    return <p></p>;
}
