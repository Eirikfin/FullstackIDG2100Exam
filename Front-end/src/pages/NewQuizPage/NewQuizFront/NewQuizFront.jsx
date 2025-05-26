import { useState, useRef } from "react"
import styles from "./quizfront.module.scss";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../hooks/useAuth";
import { InactivityRedirect } from "../../../hooks/inactivity";
const apiUrl = import.meta.env.VITE_API_URL;


export function NewQuizFront() {
   
    const [error, setError] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [coverImg, setCoverImg] = useState(null);
    const [feedback, setFeedback] = useState("afterQuestion");

    const inputCoverImg = useRef(null);

    const navigate = useNavigate();
    const {accessToken} = useAuth();

    //set inactivity timer:
    InactivityRedirect();

    //upload quiz-cover to api and reroute to creating questions
    const handleSubmit = async (e) => {
        e.preventDefault();
        try{

            //payload to api:
            const formData = new FormData();
            formData.append("title", title);
            formData.append("description", description);
            formData.append("feedback", feedback);
            if(coverImg) {
                formData.append("file", coverImg);
            }
            
            console.log(formData)
            
            const response = await fetch(`${apiUrl}/api/v1/quiz/new`, {
                method: "POST",
                headers: {
                    authorization: `Bearer ${accessToken}`
                },
                body: formData
            });

            const data = await response.json()

            //if request is not positive:
            if(!response.ok) {
                setError(data?.message)
                throw Error("Failed to submit data")
            }
            //log to see if correct:
            console.log(data);
            await navigate(`${data._id}/question/1`);


        }catch(err){
            console.log(err)
        }
        
    }


    return (
        <>
        <h1>Creating a new Quiz</h1>
       
        <div className={styles.card}>
         <h2>Quiz Front Cover</h2>
        <form onSubmit={handleSubmit}>
            <label htmlFor="Title"> Input a Title
                <input name="Title" onChange={(e) => setTitle(e.target.value)} type="text" required={true}/>
            </label>
             {/*Preview the image being uploaded*/}
            {coverImg && (
              <div>
                <img src={URL.createObjectURL(coverImg)} alt="Cover Preview" width={200} />
              </div>
            )}
            <label htmlFor="Cover-img"> Input a Cover Image:
                <button onClick={() => inputCoverImg.current?.click()} type="button">Add cover image</button>
                <input 
                name="Cover-img" 
                type="file" accept="image/*"
                ref={inputCoverImg}
                style={{display: "none"}} 
                onChange={(e) => setCoverImg(e.target.files[0])}/>
            </label>
            <label htmlFor="Description">Add a description
                <textarea name="Description" onChange={(e) => setDescription(e.target.value)} required={true}></textarea>
            </label>            
            <label htmlFor="feedback"> When will participant feedback be given?
                <select name="feedback" onChange={(e) => setFeedback(e.target.value)}>
                    <option value="afterQuestion">After Question</option>
                    <option value="afterQuiz">After Quiz</option>
                </select>
            </label>
            <input type="submit"/>
            {error && (<p>{error}</p>)}
        </form>
        </div>
        </>

    )
}