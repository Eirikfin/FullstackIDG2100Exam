import { useState, useEffect } from "react"
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { quizService } from '@/services';
import styles from './Buttons.module.scss';
import clsx from "clsx";

const Buttons = ({ status }) => {
    const { quizId } = useParams();
    const navigate = useNavigate();

    const isDraft = (status === 'draft');

    const handlePublish = async () => {
        // if quiz cover and at least one real question... allow publish
    }

    const handleClosing = async () => {
        
    }

    return (
        <div className={styles.buttons}>
            <button
                className={styles.button}
                onClick={handlePublish}
                disabled={isDraft}
            >
                Publish
            </button>
        </div>
    )
}

export default Buttons;