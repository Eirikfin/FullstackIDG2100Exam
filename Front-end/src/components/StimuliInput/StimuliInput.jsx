import { useState } from "react";
import styles from './StimuliInput.module.scss'

export default function StimuliInput({ type }) {
  const [artifact1, SetArtifact1] = useState(null);
  const [artifact2, SetArtifact2] = useState(null);
  

  //use radio buttons select correct answer for selectAi
  // drop down select for single artifact?
  if (type === "isAi")
    return (
      <div>
        <p>Upload artifact</p>
        {artifact1 && (
          <div>
              <img src={URL.createObjectURL(artifact1)} alt="artifact" />
          </div>
        )}
        <input
          name="artifact1"
          type="file"
          onChange={(e) => SetArtifact1(e.target.files[0])}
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
          onChange={(e) => SetArtifact1(e.target.files[0])}
        />
             {artifact1 && (
          <div>
              <img src={URL.createObjectURL(artifact1)} alt="artifact" width={350}/>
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
          onChange={(e) => SetArtifact2(e.target.files[0])}
        />
               {artifact2 && (
          <div>
              <img src={URL.createObjectURL(artifact2)} alt="artifact" width={350}/>
          </div>
        )}
            <label htmlFor="isAiGenerated">
              {" "}
              Is artifact ai generated?
              <input name="isAiGenerated" type="checkbox" />{" "}
            </label>
          </div>
        </div>
      </div>
    );

  return;
}
