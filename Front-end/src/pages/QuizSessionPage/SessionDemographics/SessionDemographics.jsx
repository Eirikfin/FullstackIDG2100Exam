import { useState } from "react";
import { FormAiFamiliarity } from "./components/aiFamiliarity";
import { FormAgeGroup } from "./FormAgeGroup/FormAgeGroup";
import { FormGender } from "./components/FormGender/FormGender";
import Button from "../../../components/Button/Button";
import { useNavigate, useParams } from "react-router-dom";
import { InactivityRedirect } from "../../../hooks/inactivity";
import styles from './demographics.module.scss';
const apiUrl = import.meta.env.VITE_API_URL;

export default function SessionDemographics() {
  const [error, setError] = useState("");
  const [gender, setGender] = useState("");
  const [ageGroup, setAgeGroup] = useState("");
  const [aiFamiliarity, setAiFamiliarity] = useState("");

  const { quizId, sessionId } = useParams();
  const navigate = useNavigate();

     //set inactivity timer:
        InactivityRedirect(sessionId, quizId);

  const handleSubmit = async () => {
    try {
      const payload = {
        status: "finished",
        endTime: Date.now(),
        demographics: {
          gender,
          ageGroup,
          aiFamiliarity,
        },
      };
      const response = await fetch(
        `${apiUrl}/api/v1/session/${sessionId}/demographics`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message);
        throw Error(data.error || "failed to submit demographics");
      }

      console.log(data);
      navigate(`/quizzes/${quizId}/session/${sessionId}/results`);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className={styles.page}>
      <h1>Demographics page</h1>

      <FormGender gender={gender} setGender={setGender} />
      <FormAgeGroup ageGroup={ageGroup} setAgeGroup={setAgeGroup} />
      <FormAiFamiliarity
        aiFamiliarity={aiFamiliarity}
        setAiFamiliarity={setAiFamiliarity}
      />
      <div className={styles.submit_btn}>
      <Button onClick={handleSubmit} title={"Submit"} />
      </div>
      {error && <p>{error}</p>}
    </div>
  );
}
