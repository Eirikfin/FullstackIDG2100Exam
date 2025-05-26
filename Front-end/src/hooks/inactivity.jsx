import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export function InactivityRedirect() {
  const navigate = useNavigate();
  const timerRef = useRef(null);


  //timer for redirect on inactivity:
  const resetTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      navigate(`/quizzes`);
    }, 1000 * 120); // 2 minutes
  };

  //adding eventlisteners fir activity
  useEffect(() => {
    const activityEvents = ["mousemove", "mousedown", "keydown", "touchstart", "scroll"];

    activityEvents.forEach((event) => window.addEventListener(event, resetTimer));

    resetTimer(); // start timer on mount

    //clean up on unmount:
    return () => {
      activityEvents.forEach((event) => window.removeEventListener(event, resetTimer));
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);


}

