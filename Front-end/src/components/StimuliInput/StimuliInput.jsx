import { useState } from "react";
import styles from './StimuliInput.module.scss'
import { useAuth } from "../../hooks/useAuth";
import { ArtifactRender } from "../ArtifactRender/ArtifactRender";
const apiUrl = import.meta.env.VITE_API_URL;

export default function StimuliInput({ type }) {
  //states:
  const [artifact1, SetArtifact1] = useState(null);
  const [artifact2, SetArtifact2] = useState(null);
  const [error, setError] = useState("");
  
  //variables:
  const {accessToken} = useAuth();


 //upload artifact to backend:
 const uploadArtifact = async (e, setArtifact) => {
  try{
      const artifact = e.target.files[0];
      const formData = new FormData();
      formData.append("file", artifact);
      
      const response = await fetch(`${apiUrl}/api/v1/artifact/new`, {
        method: "POST",
        headers: {
            authorization: `Bearer ${accessToken}`
        },
        body: formData
      })

      const data = await response.json();

      if(!response.ok){
        setError(data.message);
        throw Error("failed to upload artifact");
      }
      console.log(data)

      setArtifact(data.artifact);

  }catch(err){
    console.log(err);
  }
 } 

  //use radio buttons select correct answer for selectAi
  // drop down select for single artifact?
  if (type === "isAi")
    return (
      <div>
        <p>Upload artifact</p>
        {artifact1 && (
          <div>
              <ArtifactRender artifact={artifact1}/>
          </div>
        )}
        <input
          name="artifact1"
          type="file"
          onChange={(e) => uploadArtifact(e, SetArtifact1)}
        />
        <label htmlFor="isAiGenerated">
          {" "}
          Is artifact ai generated?
          <input name="isAiGenerated" type="checkbox" />
        </label>
      </div>
    );
  if (type === "selectAi")
    return (
      <div>
        <p>Upload artifacts</p>
        <div className={styles.container}>
          <div className="Artifact1">
              <input
          name="artifact1"
          type="file"
          onChange={(e) => uploadArtifact(e, SetArtifact1)}
        />
             {artifact1 && (
          <div>
              <ArtifactRender artifact={artifact1}/>
          </div>
        )}
            <label htmlFor="isAiGenerated">
              Is artifact ai generated?
              <input name="isAiGenerated" type="checkbox" />
            </label>
          </div>
          <div className="Artifact2">
              <input
          name="artifact2"
          type="file"
          onChange={(e) => uploadArtifact(e, SetArtifact2)}
        />
               {artifact2 && (
          <div>
              <ArtifactRender artifact={artifact2}/>
          </div>
        )}
            <label htmlFor="isAiGenerated">
              {" "}
              Is artifact ai generated?
              <input name="isAiGenerated" type="checkbox" />{" "}
            </label>
          </div>
        </div>
        {error && (<p>{error}</p>)}
      </div>
    );

  return;
}
