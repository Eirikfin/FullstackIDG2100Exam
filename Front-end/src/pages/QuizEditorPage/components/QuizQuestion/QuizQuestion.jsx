import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import StimuliInput from "../StimuliInput/StimuliInput";
import SelectCorrectAnswer from "../SelectCorrectAnswer/SelectCorrectAnswer";
import styles from "@/pages/QuizEditorPage/QuizEditorPage.module.scss";

const apiUrl = import.meta.env.VITE_API_URL;

const QuizQuestion = ({ id, index, question, isCreated, deleteQuestion, onSaveIdUpdate }) => {
    const { quizId } = useParams();
    const { accessToken } = useAuth();
    // const navigate = useNavigate();

    // //states:
    // //quiz elements
    // const [questionType, setQuestionType] = useState("isAi");
    // const [questionText, setQuestionText] = useState("");
    // const [correctAnswer, setCorrectAnswer] = useState("");

    // //artifact files
    // const [artifact1, setArtifact1] = useState(null);
    // const [artifact2, setArtifact2] = useState(null);

    // //if artifact is Ai:
    // const [isAi1, setIsAi1] = useState(false); // checkbox for artifact1
    // const [isAi2, setIsAi2] = useState(false); // checkbox for artifact2

    // //explainations:
    // const [technical, setTechnical] = useState("");
    // const [considerations, setConsiderations] = useState("");

    const [questionType, setQuestionType] = useState(question?.questionType ?? "isAi");
    const [questionText, setQuestionText] = useState(question?.questionText ?? "");
    const [correctAnswer, setCorrectAnswer] = useState(question?.correctAnswer ?? "");
    const [artifact1, setArtifact1] = useState(question?.artifacts?.[0] ?? null);
    const [artifact2, setArtifact2] = useState(question?.artifacts?.[1] ?? null);
    const [isAi1, setIsAi1] = useState(question?.artifacts?.[0]?.aiGenerated ?? false);
    const [isAi2, setIsAi2] = useState(question?.artifacts?.[1]?.aiGenerated ?? false);
    const [technical, setTechnical] = useState(question?.explaination?.technical ?? "");
    const [considerations, setConsiderations] = useState(question?.explaination?.considerations ?? "");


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

        // console.log(data.quiz);
        console.log(id, data.question);
        onSaveIdUpdate(id, data.question);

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
    // const resetForm = () => {
    //     setQuestionType("");
    //     setQuestionText("");
    //     setCorrectAnswer("");
    //     setArtifact1(null);
    //     setArtifact2(null);
    //     setIsAi1(false);
    //     setIsAi2(false);
    //     setTechnical("");
    //     setConsiderations("");
    //     setRequired(false);
    //     setError("");
    // };

    const addQuestion = async () => {
        await handleSubmit();
        // if (success) resetForm()
    }

    const handleDeleteQuestion = () => {
        deleteQuestion(id, isCreated);
        console.log('id', id);
        console.log('isCreated', isCreated);
    };

    // const publishQuiz = async () => {
    //     const success = await handleSubmit();

    //     if (success) {
    //     resetForm()
    //         navigate("/dashboard");
    //     }
    // }

    return (
        <div className={styles.card}>
            <h2 className={styles.h2}>Question {index}</h2>
            <div>
                <div className={styles.question__header}>
                    <label htmlFor="questionText" className={styles.question__label}>
                        <input
                            id="questionText"
                            className={styles.question}
                            type="text"
                            onChange={(e) => setQuestionText(e.target.value)}
                            value={questionText || ''}
                            maxLength={65}
                            placeholder="Question"
                        />
                    </label>
                    <label htmlFor="questionType">
                        <select
                            name="questionType"
                            id="questionType"
                            className={styles.select}
                            value={questionType || ''}
                            onChange={(e) => setQuestionType(e.target.value)}
                        >
                            <option value="" disabled>
                            Select a question type
                            </option>
                            <option value="isAi">Is stimuli Ai generated?</option>
                            <option value="selectAi">Select AI generated stimuli</option>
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
                    />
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
                        value={technical}
                    />
                    </label>
                    <label htmlFor="considerations">
                    {" "}
                    Add considerations:
                    <input
                        name="considerations"
                        type="text"
                        onChange={(e) => setConsiderations(e.target.value)}
                        value={considerations}
                    />
                    </label>
                </>
                )}


            </div>
        {error && <p>{error}</p>}
        <button type="button" onClick={addQuestion} disabled={!required}>Save</button>
        <button onClick={handleDeleteQuestion}>Delete</button>
        {/* {required && (
            <div className={styles.buttons}>
            <button type="button" onClick={addQuestion}>Add Question</button>
            <button type="button" onClick={publishQuiz}>publish quiz</button>
            </div>
        )} */}
        </div>
    );
}

export default QuizQuestion;