import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import StimuliInput from "./StimuliInput/StimuliInput";
import SelectCorrectAnswer from "./SelectCorrectAnswer/SelectCorrectAnswer";
import styles from "../QuizEdit.module.scss";

const apiUrl = import.meta.env.VITE_API_URL;

const QuizQuestion = ({ id, index, question, isCreated, status, deleteQuestion, onSaveIdUpdate }) => {
    const { quizId } = useParams();
    const { accessToken } = useAuth();
    // const navigate = useNavigate();

    const [questionType, setQuestionType] = useState(question?.questionType ?? "isAi");
    const [questionText, setQuestionText] = useState(question?.questionText ?? "");
    const [correctAnswer, setCorrectAnswer] = useState(question?.correctAnswer ?? "");
    const [artifact1, setArtifact1] = useState(question?.artifacts?.[0] ?? null);
    const [artifact2, setArtifact2] = useState(question?.artifacts?.[1] ?? null);
    const [isAi1, setIsAi1] = useState(question?.artifacts?.[0]?.aiGenerated ?? false);
    const [isAi2, setIsAi2] = useState(question?.artifacts?.[1]?.aiGenerated ?? false);
    const [technical, setTechnical] = useState(question?.explaination?.technical ?? "");
    const [considerations, setConsiderations] = useState(question?.explaination?.considerations ?? "");

    const [initialData, setInitialData] = useState(null);

    // set initial data for tracking
    useEffect(() => {
        if (!initialData) {
            setInitialData({
                questionType,
                questionText,
                correctAnswer,
                artifact1,
                artifact2,
                isAi1,
                isAi2,
                technical,
                considerations,
            });
            }
      }, []);
      
    const hasChanges = () => {
        if (!initialData) return false;
        
        //  comparing the initial and (possibly) new values
        const artifactsEqual = 
            JSON.stringify(initialData.artifact1) === JSON.stringify(artifact1) &&
            JSON.stringify(initialData.artifact2) === JSON.stringify(artifact2) &&
            initialData.isAi1 === isAi1 &&
            initialData.isAi2 === isAi2;
      
        return !(
            initialData.questionType === questionType &&
            initialData.questionText === questionText &&
            initialData.correctAnswer === correctAnswer &&
            artifactsEqual &&
            initialData.technical === technical &&
            initialData.considerations === considerations
        );
    };
      
    const [required, setRequired] = useState(false);
    const [error, setError] = useState("");

    const isPublished = (status === 'published');
    const isClosed = (status === 'closed');

    useEffect(() => {
        const requiresSecondArtifact = questionType === 'selectAi';

        if (
            questionType &&
            questionText &&
            correctAnswer &&
            artifact1 &&
            technical &&
            (requiresSecondArtifact ? artifact2 : true)
        ) {
            setRequired(true);
        } else {
            setRequired(false);
        }
    }, [questionType, questionText, correctAnswer, artifact1, artifact2, technical]);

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

        let url;

        if (isCreated) {
            // if question already have a `_id`, it is already create -> update existing question
            url = `${apiUrl}/api/v1/quizzes/${quizId}/questions/${id}`;
        } else {
            url = `${apiUrl}/api/v1/quizzes/${quizId}/questions/new`;
        }

        try {
            const response = await fetch(
                url,
                {
                method: "PATCH",
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                },
                    body: JSON.stringify(payload)
                }
            );

            const data = await response.json();

            // update question in parent
            onSaveIdUpdate(id, data.question);

            if (!response.ok) {
                setError(data.error);
                throw Error("Failed to submit question.");
            }

            setInitialData({
                questionType,
                questionText,
                correctAnswer,
                artifact1,
                artifact2,
                isAi1,
                isAi2,
                technical,
                considerations,
            });
            return true;
        } catch (err) {
            console.ERROR(err);
            return false;
        }
    };

    const addQuestion = async () => await handleSubmit();

    // delete question from database if `isCreated`, else just remove from `questions` with splice
    const handleDeleteQuestion = () => deleteQuestion(id, isCreated);

    return (
        <div className={styles.card}>
            <h2 className={styles.h2}>Question {index}</h2>
            <div className={styles.form}>
                <div className={styles.question__header}>
                    <label htmlFor="questionText" className={styles.question__label}>
                        <input
                            id="questionText"
                            className={styles.question}
                            type="text"
                            onChange={(e) => setQuestionText(e.target.value)}
                            value={questionText}
                            maxLength={65}
                            placeholder="Question"
                            disabled={isClosed}
                        />
                    </label>
                    <label htmlFor="questionType">
                        <select
                            name="questionType"
                            id="questionType"
                            className={styles.select}
                            value={questionType}
                            onChange={(e) => setQuestionType(e.target.value)}
                            disabled={isClosed}
                        >
                            <option value="" disabled hidden>
                                Select a question type
                            </option>
                            <option value="isAi">Is stimuli AI-generated?</option>
                            <option value="selectAi">Select AI-generated stimuli</option>
                        </select>
                    </label>
                </div>
                {questionType && (
                <div>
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
                        isClosed={isClosed}
                    />
                    <label htmlFor="correctAnswer">
                        Select the correct answer
                        <SelectCorrectAnswer
                            type={questionType}
                            correctAnswer={correctAnswer}
                            setCorrectAnswer={setCorrectAnswer}
                            isClosed={isClosed}
                            id={id}
                        />
                    </label>
                </div>
                )}
                {correctAnswer && (
                <>
                    <label htmlFor="technical">
                        Add a technical explanation:
                        <input
                            id="technical"
                            name="technical"
                            type="text"
                            onChange={(e) => setTechnical(e.target.value)}
                            value={technical}
                            disabled={isClosed}
                        />
                    </label>
                    <label htmlFor="considerations">
                        Add considerations:
                        <input
                            id="considerations"
                            name="considerations"
                            type="text"
                            onChange={(e) => setConsiderations(e.target.value)}
                            value={considerations}
                            disabled={isClosed}
                        />
                    </label>
                </>
                )}
                {error && <p>{error}</p>}
                {!isClosed && <button onClick={addQuestion} disabled={!required || !hasChanges()}>Save</button>}
                {!isClosed && (
                <button
                    onClick={() => {
                    const message = isPublished
                        ? "This study is published. Deleting this question may impact ongoing responses. Are you sure you want to continue?"
                        : "Are you sure you want to delete this question?";
                    if (window.confirm(message)) {
                        handleDeleteQuestion();
                    }
                    }}
                >
                    Delete
                </button>
                )}

            </div>
        </div>
    );
}

export default QuizQuestion;