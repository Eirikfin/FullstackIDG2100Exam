import { useParams } from "react-router-dom";
import { InactivityRedirect } from "../../../hooks/inactivity"


export default function SessionResult() {

    const {quizId, sessionId} = useParams();

     //set inactivity timer:
        InactivityRedirect(sessionId);
    return (
        <h1>ihf4834839845989989000000000000000000000000000000000000000000000000000</h1>

    )
}