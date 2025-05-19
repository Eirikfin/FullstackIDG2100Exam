import { useState } from "react"



export function NewQuizFront() {
    
    const [error, setError] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [coverImg, setCoverImg] = useState(null);


    //upload quiz-cover to api and reroute to creating questions
    const handleSubmit = (e) => {
        e.preventDefault();
        try{
            const payload = {
                title: title,
                description: description,
                img: coverImg
            }

            console.log("Payload:", payload);
        }catch(err){
            console.log(err)
        }
        
    }


    return (
        <>
        <h1>Creating a new Quiz</h1>
        <h2>Quiz Front Cover</h2>
        <form onSubmit={handleSubmit}>
            <label htmlFor="Title"> Input a Title
                <input name="Title" onChange={(e) => setTitle(e.target.value)} type="text" />
            </label>
             {/*Preview the image being uploaded*/}
            {coverImg && (
              <div>
                <img src={URL.createObjectURL(coverImg)} alt="Cover Preview" width={200} />
              </div>
            )}
            <label htmlFor="Cover-img"> Input a Cover Image:
                <input name="Cover-img" type="file" accept="image/*" onChange={(e) => setCoverImg(e.target.files[0])}/>
            </label>
            <label htmlFor="Description">Add a description
                <textarea name="Description" onChange={(e) => setDescription(e.target.value)}></textarea>
            </label>            
            <input type="submit"/>
        </form>
        
        </>

    )
}