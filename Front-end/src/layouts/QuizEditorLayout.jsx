import { Outlet, useParams } from "react-router-dom";
import { QuizEditorProvider } from "@/context/QuizEditorContext";

export default function QuizEditorLayout() {
    const { quizId } = useParams();

    return (
        <QuizEditorProvider quizId={quizId}>
            <Outlet />
        </QuizEditorProvider>
    );
}
