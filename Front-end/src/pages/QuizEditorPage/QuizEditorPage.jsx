import { useState, useEffect, useRef } from "react"
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
// import QuizEditorMenu from "./components/QuizEditorMenu/QuizEditorMenu";
import QuizQuestion from './components/QuizQuestion/QuizQuestion';
import styles from "./QuizEditorPage.module.scss";
import clsx from "clsx";

const apiUrl = import.meta.env.VITE_API_URL;

function QuizEditorPage() {
    // get quizId if editing quiz 
    const { quizId } = useParams();
    const navigate = useNavigate();
    const { accessToken } = useAuth();
    
    const location = useLocation();
    const newlyCreated = location.state?.created;

    const [error, setError] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [coverImg, setCoverImg] = useState(null);
    const [feedback, setFeedback] = useState("afterQuestion");
    
    const [questions, setQuestions] = useState([]);

    // construct the image path to get cover img
    const imgUrl = `${import.meta.env.VITE_API_URL}/${coverImg}`;

    const inputCoverImg = useRef(null);

    // if quizId is in URL and the quiz wasn't newly created, fetch existing quiz
    useEffect(() => {
        if (!quizId || newlyCreated) return;
        
        const fetchQuiz = async () => {
            try {
                const res = await fetch(`${apiUrl}/api/v1/quizzes/${quizId}`, {
                    method: "GET",
                    headers: {
                        authorization: `Bearer ${accessToken}`
                    },
                });
                
                const data = await res.json();
        
                console.log(data);
                setTitle(data.cover.title);
                setDescription(data.cover.description);
                setFeedback(data.feedback);
                setCoverImg(data.cover.img.path);
                setQuestions(data.questions);
            } catch (err) {
                console.error(err);
                setError("Failed to load quiz",);
            }
        };
      
        fetchQuiz();
      }, [quizId, newlyCreated, accessToken]);
      
    useEffect(() => {
        console.log("Questions:", questions);
    }, [questions]);
    

    //upload quiz-cover to api and reroute to creating questions
    const handleSubmit = async (e) => {
        e.preventDefault();

        // cannot POST if quiz is getting edited

        if (quizId) return;
        try {

            //payload to api:
            const formData = new FormData();
            formData.append("title", title);
            formData.append("description", description);
            formData.append("feedback", feedback);

            if (coverImg) {
                formData.append("file", coverImg);
            }
            
            console.log(formData)
            
            const response = await fetch(`${apiUrl}/api/v1/quizzes/new`, {
                method: "POST",
                headers: {
                    authorization: `Bearer ${accessToken}`
                },
                body: formData
            });

            const data = await response.json()

            //if request is not positive:
            if (!response.ok) {
                setError(data?.message)
                throw Error("Failed to submit data")
            }

            console.log(data);

            // pass in the data the recently created quiz cover as local state to avoid refetching
            navigate(`/quiz/${data._id}/edit`, { state: { created: true } });

        } catch(err){
            console.error(err)
        }   
    }

    // append new element to `questions` state to begin creating a new question
    const addQuestion = () => {
        const tempQuestion = {
          id: crypto.randomUUID(),
          questionText: "",
          correctAnswer: "",
          questionType: "isAi",
          artifacts: [],
          explaination: { technical: "", considerations: "" },
          isCreated: false,
        };

        setQuestions(prev => [...prev, tempQuestion]);
    };
      

    const deleteQuestion = async (id, isCreated) => {
        if (isCreated) {
            try {
                const response = await fetch(`${apiUrl}/api/v1/quizzes/${quizId}/question/${id}`, {
                    method: "DELETE",
                    headers: {
                        authorization: `Bearer ${accessToken}`,
                    },
                });
                if (!response.ok) {
                    throw new Error("Failed to delete question from server");
                }
            } catch (error) {
                console.error(error);
                return;
            }
        }

        // remove question locally
        setQuestions(prev => prev.filter(q => (q._id ?? q.id) !== id));
    };      

    const updateQuestionId = (oldId, updatedQuestion) => {
        setQuestions(prevQuestions =>
          prevQuestions.map(q =>
            q.id === oldId ? updatedQuestion : q
          )
        );
    };

    return (
        <div className={styles.cont}>
            {/* <QuizEditorMenu /> */}
            <div className={styles.card}>
                <h1 className={styles.h1}>Quiz Cover</h1>
                <form className={styles.form} onSubmit={handleSubmit}>
                    <label htmlFor="Title">
                        <input name="Title"
                            className={styles.title}
                            onChange={(e) => setTitle(e.target.value)}
                            value={title}
                            type="text"
                            required={true}
                            placeholder="Title"
                            maxLength={60}
                        />
                    </label>
                    {/*Preview the image being uploaded*/}
                    <div className={clsx(styles.preview, { [styles.preview__dotted]: !coverImg })}>
                        { coverImg
                            ? (
                                typeof coverImg === "string" // loaded from server
                                ? <img className={styles.img} src={imgUrl} alt="Cover Preview" />
                                : <img className={styles.img} src={URL.createObjectURL(coverImg)} alt="Cover Preview" />
                              )
                            : ( 
                                <svg xmlns="http://www.w3.org/2000/svg" className={styles.preview__svg} viewBox="0 -960 960 960">
                                    <path d="M480-480ZM200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h320v80H200v560h560v-320h80v320q0 33-23.5 56.5T760-120H200Zm40-160h480L570-480 450-320l-90-120-120 160Zm440-320v-80h-80v-80h80v-80h80v80h80v80h-80v80h-80Z"/>
                                </svg>
                              )
                        }
                    </div>
                    
                    <label htmlFor="Cover-img">
                        <button onClick={() => inputCoverImg.current?.click()} type="button">Upload cover</button>
                        <input 
                        name="Cover-img" 
                        type="file" accept="image/*"
                        ref={inputCoverImg}
                        style={{display: "none"}} 
                        onChange={(e) => setCoverImg(e.target.files[0])}/>
                    </label>

                    <label htmlFor="Description" className={styles.col}>Description
                        <textarea name="Description" onChange={(e) => setDescription(e.target.value)} value={description} required={true}></textarea>
                    </label>            
                    <label htmlFor="feedback" className={styles.row}> When will participant feedback be given?
                        <select name="feedback" onChange={(e) => setFeedback(e.target.value)} value={feedback}>
                            <option value="afterQuestion">After Question</option>
                            <option value="afterQuiz">After Quiz</option>
                        </select>
                    </label>
                    <input type="submit" value="Save"/>
                    {error && (<p>{error}</p>)}
                </form>
            </div>

            {questions && questions.map((q, idx) => (
                <QuizQuestion 
                    key={q._id || q.id} 
                    index={idx + 1} 
                    id={q._id || q.id}
                    question={q} 
                    isCreated={!!q._id} 
                    deleteQuestion={deleteQuestion} 
                    onSaveIdUpdate={updateQuestionId} 
                />
            ))}

            <button className={styles.add} onClick={addQuestion} disabled={!quizId}>
                Add question
            </button>
        </div>
    )
}

export default QuizEditorPage;1748224340874