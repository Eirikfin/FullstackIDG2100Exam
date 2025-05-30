import { useState, useRef } from "react";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { quizService } from "@/services";
import { formatDate } from "@/utils/dateFormatter";
import styles from "./QuizCard.module.scss";
import { useQuizStatus } from "@/hooks/useQuizStatus";
import PopupModal from '@/components/PopupModal/PopupModal';
import { useClickAway } from 'react-use';

const QuizCard = ({ quiz, onDelete }) => {
	const navigate = useNavigate();
	const { accessToken } = useAuth();

	const [status, setStatus] = useState(quiz.status || "draft");
	const isPublished = status === "published";

	// use custom hook that updates quiz status
	const {
		showPublishConfirm,
		openConfirm,
		closeConfirm,
		handlePublishToggle: handlePublishToggleInternal,
	} = useQuizStatus(accessToken, quiz._id, status, setStatus);

	const [isOpened, setIsOpened] = useState(false);
	const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

	const modalRef = useRef(null);
	const menuButtonRef = useRef(null);

	const imgUrl = `${import.meta.env.VITE_API_URL}/${quiz.cover.img.path}`;

	useClickAway(modalRef, (event) => {
		if (
			menuButtonRef.current &&
			!menuButtonRef.current.contains(event.target)
		) {
			setIsOpened(false);
		}
	});

	const handleMenu = (e) => {
		e.stopPropagation();
		setIsOpened(true);
	};

	const handleCardClick = () => {
		if (isOpened) return;
		navigate(`/editor/quiz/${quiz._id}`);
	};

	const deleteQuiz = async () => {
		try {
			await quizService.deleteQuiz(accessToken, quiz._id);
			onDelete(quiz._id);
		} catch (err) {
			console.error(err);
		} finally {
			setShowDeleteConfirm(false);
		}
	};

	const onPublishToggle = () => {
		handlePublishToggleInternal();
		setIsOpened(false);
	};

	return (
		<>
		<div className={styles.card} onClick={handleCardClick}>
			<div className={styles.img}>
			{imgUrl && <img src={imgUrl} alt={quiz.cover.img.name} />}
			</div>
			<div className={styles.info}>
			<span className={styles.title}>{quiz.cover.title}</span>
			<span className={styles.date}>Updated {quiz.updatedAt && formatDate(quiz.updatedAt)}</span>
				<div className={styles.row}>
					<div
						className={`${styles.label} ${
							status === 'draft'
							? styles.draft
							: status === 'published'
							? styles.published
							: styles.closed
						}`}
						>
						{status}
					</div>
					<div className={styles.menu__wrapper}>
					<button className={styles.menu} onClick={handleMenu} ref={menuButtonRef}>
						<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" className={styles.dots}>
						<path d="M480-160q-33 0-56.5-23.5T400-240q0-33 23.5-56.5T480-320q33 0 56.5 23.5T560-240q0 33-23.5 56.5T480-160Zm0-240q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm0-240q-33 0-56.5-23.5T400-720q0-33 23.5-56.5T480-800q33 0 56.5 23.5T560-720q0 33-23.5 56.5T480-640Z" />
						</svg>
					</button>

					{isOpened && (
						<div className={styles.modal} ref={modalRef} onClick={e => e.stopPropagation()}>
						<button
							className={styles.action}
							onClick={(e) => {
								e.stopPropagation();
								setShowDeleteConfirm(true);
								setIsOpened(false);
							}}
						>
							Delete
						</button>
						<button
							className={styles.action}
							onClick={(e) => {
								e.stopPropagation();
								openConfirm();
								setIsOpened(false);
							}}
						>
							{isPublished ? "Unpublish" : "Publish"}
						</button>
						</div>
					)}
					</div>
				</div>
			</div>
		</div>

			<PopupModal
				isOpen={showPublishConfirm}
				message={
				isPublished
					? "Are you sure you want to unpublish this quiz?"
					: "Are you sure you want to publish this quiz?"
				}
				onConfirm={onPublishToggle}
				onCancel={closeConfirm}
			/>

			<PopupModal
				isOpen={showDeleteConfirm}
				message="Are you sure you want to delete this quiz?"
				onConfirm={deleteQuiz}
				onCancel={() => setShowDeleteConfirm(false)}
			/>
		</>
	);
};

export default QuizCard;
