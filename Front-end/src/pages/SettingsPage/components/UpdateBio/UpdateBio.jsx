import { useState } from "react"
import Button from "../../../../components/Button/Button";
import styles from "./UpdateBio.module.scss";

const apiUrl = import.meta.env.VITE_API_URL;

export default function UpdateBio({accessToken}) {

    //states
    const [description, setDescription] = useState();
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");


    const handleSubmit = async () => {
        try{
            const payload = {
                description
            }

            const response = await fetch(`${apiUrl}/api/v1/user/update-bio`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    authorization: `Bearer ${accessToken}`
                },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if(!response.ok) {
                setError(data.message)
                throw Error(data.error || "Failed to update bio");
            }

            setSuccess(true);
        }catch(err){
            console.log(err);
        }
    }

    return(
        <div>
            <textarea className={styles.settingsTextarea} placeholder="Enter your biography.." onChange={(e) => setDescription(e.target.value)}></textarea>
            <Button className={styles.settingsButton} onClick={handleSubmit} title={"Update Bio"}/>
            {error && <p className={styles.settingsText}>{error}</p>}
            {success && <p className={styles.settingsText}>Bio was updated!</p>}
        </div>
    )
}