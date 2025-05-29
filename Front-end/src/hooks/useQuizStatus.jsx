import { useState } from "react";
import { quizService } from "@/services";

export function useQuizStatus(accessToken, quizId, initialStatus, onStatusChange) {
    const [error, setError] = useState(null);
    const [showPublishConfirm, setShowPublishConfirm] = useState(false);
    const [status, setStatus] = useState(initialStatus);

    const isPublished = status === "published";
    const isClosed = status === "closed";

    const openConfirm = () => setShowPublishConfirm(true);
    const closeConfirm = () => setShowPublishConfirm(false);

    const updateStatus = async (newStatus) => {
        setError(null);
        
        try {
            const res = await quizService.updateQuizStatus(accessToken, quizId, newStatus);
            
            if (res) {
                setStatus(newStatus);
                if (onStatusChange) onStatusChange(newStatus);
                return true;
            }
        } catch (err) {
            setError(err.message || "Error updating quiz status");
        }

        return false;
    };

    const handlePublishToggle = async () => {
        const newStatus = isPublished ? "closed" : "published";
        const success = await updateStatus(newStatus);
        
        if (success) {
            setShowPublishConfirm(false);
        }
    };

    return {
        status,
        setStatus,
        isPublished,
        isClosed,
        showPublishConfirm,
        openConfirm,
        closeConfirm,
        handlePublishToggle,
        error,
    };
}
