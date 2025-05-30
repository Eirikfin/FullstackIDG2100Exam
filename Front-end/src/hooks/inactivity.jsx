// useInactivityRedirect.js
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const apiUrl = import.meta.env.VITE_API_URL;

export function InactivityRedirect(sessionId, quizId) {
  const navigate = useNavigate();
  const timerRef = useRef(null);

  useEffect(() => {
    const resetTimer = () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(async () => {
        //clear localstorage:
        localStorage.removeItem("answeredQuestions");
        //set the session satus as abandoned
        await fetch(`${apiUrl}/api/v1/session/${sessionId}/abandon`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: "abandoned" }),
        });
        //navigate back to quiz front page
        navigate(`/quizzes/${quizId}`);
      }, 1000 * 120);
    };

    const activityEvents = ["mousemove", "mousedown", "keydown", "touchstart", "scroll"];
    activityEvents.forEach((event) => window.addEventListener(event, resetTimer));
    resetTimer();

    return () => {
      activityEvents.forEach((event) => window.removeEventListener(event, resetTimer));
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [sessionId]);
}
