import { useEffect, useState } from "react";
import { ArtifactRender } from "../../../../../components/ArtifactRender/ArtifactRender";
import styles from "./previousArtifact.module.scss";
const apiUrl = import.meta.env.VITE_API_URL;

export function SelectPreviousArtifact() {
    const [artifacts, setArtifacts] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try{
            const response = await fetch(`${apiUrl}/api/v1/artifact/all?page=1`)

            const data = await response.json();

            if(!response.ok) {
                setError(data.message)
                throw Error("Failed to fetch artifacts")
            }

            setArtifacts(data.artifacts);
            console.log(data);
        }catch(err){
            console.log(err);
        }
        }

        fetchData();


    },[])




   return (
    <>
      {error && <p className="text-red-500">{error}</p>}
      {artifacts.length > 0 ? (
        <div className={styles.container}>
          {artifacts.map((item) => (
            
            <div className={styles.cell} key={item._id}>
            
              <p>{item.artifact.name}</p>
              <ArtifactRender artifact={item.artifact}/>
            </div>
          ))}
        </div>
      ) : (
        !error && <p>No artifacts found.</p>
      )}

    </>
  );
}