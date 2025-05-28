import { useState, useRef, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { quizService } from "@/services";
import { formatDate } from "@/utils/dateFormatter";
import styles from "./QuizCard.module.scss";

const QuizCard = ({ quiz, onDelete }) => {
    const navigate = useNavigate();
    const { accessToken } = useAuth();
    const [isOpened, setIsOpened] = useState(false);

    const modalRef = useRef(null);
    const menuButtonRef = useRef(null);

    const imgUrl = `${import.meta.env.VITE_API_URL}/${quiz.cover.img.path}`;

    const handleMenu = (e) => {
        e.stopPropagation();
        setIsOpened(true);
    };

    const handleCardClick = () => {
        navigate(`/editor/quiz/${quiz._id}`);
    };

    // use ref to check if DOM elements is targetted
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                modalRef.current &&
                !modalRef.current.contains(event.target) &&
                menuButtonRef.current &&
                !menuButtonRef.current.contains(event.target)
            ) {
                setIsOpened(false);
            }
        };

        if (isOpened) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpened]);

    const deleteQuiz = async (e) => {
        e.stopPropagation();

        try {
            await quizService.deleteQuiz(accessToken, quiz._id);
            // handle function to notify parent to remove this quiz from list
            onDelete(quiz._id);
        } catch (err) {
            console.error(err);
        }  
    }

    return (
        <div className={styles.card} onClick={handleCardClick}>
            <div className={styles.img}>
                {imgUrl && <img src={imgUrl} alt={quiz.cover.img.name} />}
            </div>
            <div className={styles.info}>
                <span className={styles.title}>{quiz.cover.title}</span>
                <span className={styles.date}>Updated {quiz.updatedAt && formatDate(quiz.updatedAt)}</span>
                <div className={styles.row}>
                    <div className={styles.label}>
                        {quiz.status && quiz.status}
                    </div>
                    <div className={styles.menu__wrapper}>
                        <button className={styles.menu} onClick={handleMenu} ref={menuButtonRef}>
                            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" className={styles.dots}>
                                <path d="M480-160q-33 0-56.5-23.5T400-240q0-33 23.5-56.5T480-320q33 0 56.5 23.5T560-240q0 33-23.5 56.5T480-160Zm0-240q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm0-240q-33 0-56.5-23.5T400-720q0-33 23.5-56.5T480-800q33 0 56.5 23.5T560-720q0 33-23.5 56.5T480-640Z"/>
                            </svg>
                        </button>
                        {isOpened && (
                            <div className={styles.modal} ref={modalRef} onClick={(e) => deleteQuiz(e)}>
                                Delete
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuizCard;
