import { useState, useEffect, useRef } from "react"
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import QuizQuestion from './components/QuizQuestion/QuizQuestion';
import Buttons from "./components/Buttons/Buttons";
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

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [coverImg, setCoverImg] = useState(null);
    const [feedback, setFeedback] = useState("afterQuestion");
    
    const [questions, setQuestions] = useState([]);
    const [status, setStatus] = useState('draft');
    const [previewUrl, setPreviewUrl] = useState(null);

    // track if changes have happened
    const [initialData, setInitialData] = useState(null);

    // construct the image path to get cover img
    const imgUrl = `${import.meta.env.VITE_API_URL}/${coverImg}`;
    const inputCoverImg = useRef(null);

    // if quizId is in URL and the quiz wasn't newly created, fetch existing quiz
    useEffect(() => {
        if (!quizId || newlyCreated || !accessToken) {
            setLoading(false);
            return;
        }

        setLoading(true);
        setError("");

        const fetchQuiz = async () => {
            try {
                const res = await fetch(`${apiUrl}/api/v1/quizzes/${quizId}`, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${accessToken}`
                    },
                });
                
                const data = await res.json();
        
                console.log(data);
                setTitle(data.cover?.title || "");
                setDescription(data.cover?.description || "");
                setFeedback(data.feedback || "afterQuestion");
                setCoverImg(data.cover?.img?.path || null);
                setQuestions(data.questions || []);
                setStatus(data.status);

                setInitialData({
                    title: data.cover?.title || "",
                    description: data.cover?.description || "",
                    feedback: data.feedback || "afterQuestion",
                    coverImg: data.cover?.img?.path || null,
                });
            } catch (err) {
                console.error(err);
                setError("Failed to load quiz",);
            } finally {
                setLoading(false);
            }
        };
    
    fetchQuiz();
    }, [quizId, newlyCreated, accessToken]);

    useEffect(() => {
        if (coverImg && typeof coverImg !== 'string') {
            const url = URL.createObjectURL(coverImg);
            setPreviewUrl(url);
        
            // release memory when file changes or component unmounts
            return () => {
                URL.revokeObjectURL(url); 
                setPreviewUrl(null);
            };
        } else {
            // If coverImg is string (from server), clear previewUrl
            setPreviewUrl(null);
        }
    }, [coverImg]);

    useEffect(() => {
        return () => {
          if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
          }
        };
    }, [previewUrl]);
              
    //upload quiz-cover to api and reroute to creating questions
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            //payload to api:
            const formData = new FormData();
            formData.append("title", title);
            formData.append("description", description);
            formData.append("feedback", feedback);

            if (coverImg) formData.append("file", coverImg);
            let response, url, method;

            // change variables depending on if editing existing quiz vs. creating a new 'quiz' document
            if (quizId) {
                url = `${apiUrl}/api/v1/quizzes/${quizId}/cover`;
                method = "PATCH";
            } else {
                url = `${apiUrl}/api/v1/quizzes/new`;
                method = "POST";
            }

            response = await fetch(url, {
                method,
                headers: {
                    authorization: `Bearer ${accessToken}`,
                },
                body: formData,
            });

            const data = await response.json();
            
            //if request is not positive:
            if (!response.ok) {
                setError(data?.message)
                throw Error("Failed to submit data")
            }

            // update the tracking with the newest data
            setInitialData({
                title,
                description,
                feedback,
                coverImg
            });

            // pass in the data the recently created quiz cover as local state to avoid refetching; only reroute if new quiz created
            if (!quizId) {
                navigate(`/quiz/${data._id}/edit`, { state: { created: true } });
            }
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
                const response = await fetch(`${apiUrl}/api/v1/quizzes/${quizId}/questions/${id}`, {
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

    // when a new question is added in the db, update temp id with `_id` field to make it possible to delete the question properly
    const updateQuestionId = (oldId, updatedQuestion) => {
        setQuestions(prevQuestions =>
          prevQuestions.map(q =>
            q.id === oldId ? updatedQuestion : q
          )
        );
    };

    //
    const hasChanges = () => {
        if (!initialData) return true;
    
        return (
            title !== initialData.title ||
            description !== initialData.description ||
            feedback !== initialData.feedback ||
            coverImg !== initialData.coverImg
        );
    };
      
    if (loading) return <p>Loading...</p>;

    return (
        <div>
            <Buttons status={status} />
            <div className={styles.cont}>
                {/* <QuizEditorMenu /> */}
                <div className={styles.card}>
                    <h1 className={styles.h1}>Quiz Cover</h1>
                    <form className={styles.form} onSubmit={handleSubmit}>
                        <label htmlFor="title">
                            <input
                                name="title"
                                id="title"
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
                                    : <img className={styles.img} src={previewUrl} alt="Cover Preview" />
                                )
                                : ( 
                                    <svg xmlns="http://www.w3.org/2000/svg" className={styles.preview__svg} viewBox="0 -960 960 960">
                                        <path d="M480-480ZM200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h320v80H200v560h560v-320h80v320q0 33-23.5 56.5T760-120H200Zm40-160h480L570-480 450-320l-90-120-120 160Zm440-320v-80h-80v-80h80v-80h80v80h80v80h-80v80h-80Z"/>
                                    </svg>
                                )
                            }
                        </div>
                        
                        <label htmlFor="cover_img">
                            <button onClick={() => inputCoverImg.current?.click()} type="button">Upload cover</button>
                            <input 
                                name="cover_img"
                                id="cover_img" 
                                type="file" accept="image/*"
                                ref={inputCoverImg}
                                style={{display: "none"}} 
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (!file) return;
                                    setCoverImg(file);
                                    const url = URL.createObjectURL(file);
                                    setPreviewUrl(url);
                                }}
                            />
                        </label>

                        <label htmlFor="description" className={styles.col}>Description
                            <textarea id="description" name="description" onChange={(e) => setDescription(e.target.value)} value={description} required={true}></textarea>
                        </label>            
                        <label htmlFor="feedback" className={styles.row}> When will participant feedback be given?
                            <select name="feedback"
                                id="feedback"
                                onChange={(e) => setFeedback(e.target.value)}
                                value={feedback}
                            >
                                <option value="afterQuestion">After Question</option>
                                <option value="afterQuiz">After Quiz</option>
                            </select>
                        </label>
                        <input type="submit" value="Save" disabled={!hasChanges()} />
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
        </div>
    )
}

export default QuizEditorPage;