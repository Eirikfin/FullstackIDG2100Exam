import { useState, useEffect } from "react";
import { ArtifactRender } from "../../../../components/ArtifactRender/ArtifactRender";
import styles from "./UserArtifacts.module.scss";
const apiUrl = import.meta.env.VITE_API_URL;

export default function UserArtifacts({ accessToken }) {
    const [artifacts, setArtifacts] = useState([]);
    const [error, setError] = useState("");


    useEffect(() => {
        const fetchData = async () => {
        try{
            const response = await fetch(`${apiUrl}/api/v1/artifact/user`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    authorization: `Bearer ${accessToken}`
                }
            });

            const data = await response.json();

            if(!response.ok){
                setError(data.message)
                throw Error(data.error || "failed to fetch artifacts");
            }

            setArtifacts(data);
            console.log(data)
        }catch(err){
            console.log(err);
        }
        }
        fetchData();
    
}, [] );

    if(artifacts){
        return(
            <div className={styles.container}>
            {artifacts?.map( artifact => (
                <div className={styles.card} key={artifact?._id}>
                    <ArtifactRender artifact={artifact.artifact}/>
                    
                </div>
            ))}
            </div>
        )
    }

    if(error){
        return <p>{error}</p>
    }

    return (
    <p>loading...</p>)
}