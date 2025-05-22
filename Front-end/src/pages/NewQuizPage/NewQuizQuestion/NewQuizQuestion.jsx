import { useParams } from "react-router-dom";
import styles from "./newQuestion.module.scss";
import { useState, useEffect } from "react";
import StimuliInput from "./pagecomponents/StimuliInput/StimuliInput"
import SelectCorrectAnswer from "./pagecomponents/SelectCorrectAnswer";
import { useAuth } from "../../../hooks/useAuth";
const apiUrl = import.meta.env.VITE_API_URL;
export function NewQuizQuestion() {
    
    const {quizId, index} = useParams();
    const {accessToken} = useAuth();
    //states:
    //quiz elements
    const [questionType, setQuestionType] = useState("");
    const [questionText, setQuestionText] = useState("");
    const [correctAnswer, setCorrectAnswer] = useState("")
    //artifact files
    const [artifact1, setArtifact1] = useState(null);
    const [artifact2, setArtifact2] = useState(null);
    //explainations:
    const [technical, setTechnical] = useState("");
    const [considerations, setConsiderations] = useState("");
    
    const [required, setRequired] = useState(false);
    const [error, setError] = useState("");

    
    useEffect(() => {
    if (questionType && questionText && correctAnswer && artifact1 && technical) {
        setRequired(true);
    } else {
        setRequired(false);
    }
}, [questionType, questionText, correctAnswer, artifact1, technical]);

    
    const handleSubmit = async (e) => {
        e.preventDefault();
        //array of artifacts
        const artifacts = [artifact1];
        //if questionType is selectai add second artifact to array:
        if(questionType === "selectAi" && artifact2) {
            artifacts.push(artifact2);
        }
        //question to quiz:
        const payload = {
            questionType: questionType,
            questionText: questionText,
            correctAnswer: correctAnswer,
            artifacts: artifacts,
            explaination: {
                technical: technical,
                considerations: considerations
            }
        }

        try{
            const response = await fetch(`${apiUrl}/api/v1/quiz/${quizId}/question/new`, {
                method: "PATCH",
                headers: {
                    authorization: `Bearer ${accessToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if(!response.ok) {
                setError(data.error)
                throw Error("failed to submit question.")
            }

            console.log(data)
        }catch(err){
            console.log(err);
        }
    }


    // add "add question" and "publish Quiz"
    return (
        <div className={styles.card}>
            <h2>Question {index}</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="questionType"> Select question Type:
                    <select name="questionType"  value={questionType} onChange={(e) => setQuestionType(e.target.value)}>
                            <option value="" disabled>Select a question type</option>
                            <option value="isAi">Is stimuli Ai generated?</option>
                            <option value="selectAi">Select AI generated stimuli</option>
                    </select>
                </label>
                {questionType && (
                    <div>
                    <label htmlFor="questionText">Question text:
                        <input type="text" onChange={(e) => setQuestionText(e.target.value)}/>
                        <StimuliInput 
                        type={questionType}
                        artifact1={artifact1}
                        artifact2={artifact2}
                        setArtifact1={setArtifact1}
                        setArtifact2={setArtifact2}
                        />
                    </label>
                    <label htmlFor="correctAnswer"> Select the correct Answer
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
                    <label htmlFor="technical"> Add a technical explanation:
                        <input name="technical" type="text" onChange={(e) => setTechnical(e.target.value)}/>
                    </label>
                    <label htmlFor="considerations"> Add considerations:
                        <input name="considerations" type="text" onChange={(e) => setConsiderations(e.target.value)}/>
                    </label>
                    </>
                )}

                {required && (
                    <input type="submit"/>
                )}
            </form>


        </div>


    )
}