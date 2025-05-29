import { useState, useEffect, useRef } from "react"
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useQuizStatus } from "@/hooks/useQuizStatus";
import QuizQuestion from './components/QuizQuestion';
import Button from '@/components/Button/Button';
import PopupModal from '@/components/PopupModal/PopupModal';
import LoadingSpinner from "@/components/LoadingSpinner";
import styles from "./QuizEdit.module.scss";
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
    const [localStatus, setLocalStatus] = useState('draft');
    const [previewUrl, setPreviewUrl] = useState(null);

    // track if changes have happened
    const [initialData, setInitialData] = useState(null);

    const {
        status,
        setStatus,
        isPublished,
        isClosed,
        showPublishConfirm,
        openConfirm,
        closeConfirm,
        handlePublishToggle,
        error: statusError
    } = useQuizStatus(accessToken, quizId, localStatus, setLocalStatus);


    // construct the image path to get cover img
    const imgUrl = `${import.meta.env.VITE_API_URL}/${coverImg}`;
    const inputCoverImg = useRef(null);

    // const isDraft = (status === 'draft');
    // const [showPublishConfirm, setShowPublishConfirm] = useState(false);
    // const isPublished = (status === 'published');
    // const isClosed = (status === 'closed');

    // const handleConfirmPublishToggle = () => {
    //     setShowPublishConfirm(true);
    // };
  
    // const handlePublishToggle = async () => {
    //     const newStatus = isPublished ? 'closed' : 'published';
    //     const success = await updateStatus(quizId, newStatus, setStatus);
    //     if (success) {
    //       setShowPublishConfirm(false);
    //     }
    // };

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
                navigate(`/editor/quiz/${data._id}`, { state: { created: true } });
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

    // a valid quiz is one with at least one existing question
    const isValidQuiz = questions.some(q => q._id);

    // check if current fields has changed from the last fetched updated fields
    const hasChanges = () => {
        if (!initialData) return true;
    
        return (
            title !== initialData.title ||
            description !== initialData.description ||
            feedback !== initialData.feedback ||
            coverImg !== initialData.coverImg
        );
    };
      
    if (loading) return <LoadingSpinner />;

    return (
        <div>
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
                                disabled={isClosed}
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
                            {!isClosed && <Button onClick={() => inputCoverImg.current?.click()} title="Upload cover" variant="border" style="square" />}
                            <input 
                                name="cover_img"
                                id="cover_img" 
                                type="file" accept="image/*"
                                ref={inputCoverImg}
                                style={{display: "none"}} 
                                disabled={isClosed}
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (!file) return;
                                    setCoverImg(file);
                                    const url = URL.createObjectURL(file);
                                    setPreviewUrl(url);
                                }}
                            />
                        </label>

                        <label htmlFor="description" className={clsx(styles.col, styles.subtitle)}>Description
                            <textarea id="description" className={styles.desc} name="description" onChange={(e) => setDescription(e.target.value)} value={description} required={true} disabled={isClosed}></textarea>
                        </label>            
                        <label htmlFor="feedback" className={styles.row}> When will participant feedback be given?
                            <select name="feedback"
                                id="feedback"
                                className={styles.select__small}
                                onChange={(e) => setFeedback(e.target.value)}
                                value={feedback}
                                disabled={isClosed}
                            >
                                <option value="afterQuestion">After Question</option>
                                <option value="afterQuiz">After Quiz</option>
                            </select>
                        </label>
                        {!isClosed && <Button type="submit" title="Save" disabled={!hasChanges()} />}
                        {error && (<p>{error}</p>)}
                    </form>
                </div>

                {questions && questions.map((q, idx) => (
                    <QuizQuestion 
                        key={q._id || q.id} 
                        index={idx + 1} 
                        id={q._id || q.id}
                        status={status}
                        question={q} 
                        isCreated={!!q._id} 
                        deleteQuestion={deleteQuestion} 
                        onSaveIdUpdate={updateQuestionId} 
                    />
                ))}

                <div className={styles.row}>
                    <Button className={styles.add} onClick={addQuestion} disabled={!quizId || isClosed} title="Add question" />
                    <Button
                        onClick={openConfirm}
                        title={isPublished ? "Unpublish" : "Publish"}
                        disabled={!isValidQuiz}
                        variant="border"
                    />
                
                    <PopupModal
                        isOpen={showPublishConfirm}
                        message={
                        isPublished
                            ? "Are you sure you want to unpublish this quiz?"
                            : "Are you sure you want to publish this quiz?"
                        }
                        onConfirm={handlePublishToggle}
                        onCancel={closeConfirm}
                    />
                
                    {statusError && <p>{statusError}</p>}
                </div>
            </div>
        </div>
    )
}

export default QuizEditorPage;
