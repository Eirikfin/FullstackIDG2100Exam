import { useState, useRef } from "react";
import styles from "./StimuliInput.module.scss";
import { useAuth } from "../../../../../hooks/useAuth";
import { ArtifactRender } from "../../../../../components/ArtifactRender/ArtifactRender";
import { SelectPreviousArtifact } from "../selectPreviousArtifact/SelectPreviousArtifact";
const apiUrl = import.meta.env.VITE_API_URL;

export default function StimuliInput({
  type,
  artifact1,
  artifact2,
  setArtifact1,
  setArtifact2,
  isAi1,
  isAi2,
  setIsAi1,
  setIsAi2,
}) {
  //states:
  const [error, setError] = useState("");
  const [artifactWindow, setArtifactWindow] = useState(false);
  const [selectingArtifactSlot, setSelectingArtifactSlot] = useState(null);

  //input refs
  const fileInputRef1 = useRef(null); // for artifact1
  const fileInputRef2 = useRef(null); // for artifact2
  const fileInputRefIsAi = useRef(null); // for "isAi" single artifact mode

  //variables:
  const { accessToken } = useAuth();

  //upload artifact to backend:
  const uploadArtifact = async (e, setArtifact) => {
    try {
      const artifact = e.target.files[0];
      const formData = new FormData();
      formData.append("file", artifact);

      const response = await fetch(`${apiUrl}/api/v1/artifact/new`, {
        method: "POST",
        headers: {
          authorization: `Bearer ${accessToken}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message);
        throw Error("failed to upload artifact");
      }
      console.log(data);

      setArtifact(data.artifact);
    } catch (err) {
      console.log(err);
    }
  };

  const toggleArtifacts = (slot) => {
    setSelectingArtifactSlot(slot);
    setArtifactWindow(true);
  };


  const handleUploadClick = (slot) => {
    if (slot === "artifact1") {
    fileInputRef1.current?.click();
  } else if (slot === "artifact2") {
    fileInputRef2.current?.click();
  } else if (slot === "isAi") {
    fileInputRefIsAi.current?.click();
  }
  }

  if (type === "isAi")
    return (
      <div>
        <p>Upload artifact</p>
        <button onClick={() => toggleArtifacts("artifact1")} type="button">
          Choose previous artifact
        </button>
        <button type="button" onClick={() => handleUploadClick("isAi")}>Upload new Artifact</button>
        {artifactWindow && (
          <SelectPreviousArtifact
            setArtifact={
              selectingArtifactSlot === "artifact1"
                ? setArtifact1
                : setArtifact2
            }
            setArtifactWindow={setArtifactWindow}
          />
        )}

        {artifact1 && (
          <div>
            <ArtifactRender artifact={artifact1} />
          </div>
        )}
        <input
          name="artifact1"
          ref={fileInputRefIsAi}
          style={{display: "none"}}
          type="file"
          onChange={(e) => uploadArtifact(e, setArtifact1)}
        />
        <label htmlFor="isAiGenerated">
          Is artifact ai generated?
          <input
            id="isAiGenerated1"
            name="isAiGenerated1"
            type="checkbox"
            checked={isAi1}
            onChange={(e) => setIsAi1(e.target.checked)}
          />
        </label>
      </div>
    );
  if (type === "selectAi")
    return (
      <div>
        <p>Upload artifacts</p>
        <div className={styles.container}>
          <div className={styles.Artifact1}>
            <button onClick={() => toggleArtifacts("artifact1")} type="button">
              Choose previous artifact
            </button>
            <button type="button" onClick={() => handleUploadClick("artifact1")}>Upload new Artifact</button>
            {artifactWindow && (
              <SelectPreviousArtifact
                setArtifact={
                  selectingArtifactSlot === "artifact1"
                    ? setArtifact1
                    : setArtifact2
                }
                setArtifactWindow={setArtifactWindow}
              />
            )}
            <input
              name="artifact1"
              type="file"
              ref={fileInputRef1}
              style={{display: "none"}}
              onChange={(e) => uploadArtifact(e, setArtifact1)}
            />
            {artifact1 && (
              <div>
                <h3>Artifact 1</h3>
                <ArtifactRender artifact={artifact1} />
              </div>
            )}
            <label htmlFor="isAiGenerated">
              Is artifact ai generated?
              <input
                id="isAiGenerated1"
                name="isAiGenerated1"
                type="checkbox"
                checked={isAi1}
                onChange={(e) => setIsAi1(e.target.checked)}
              />
            </label>
          </div>
          <div className={styles.Artifact2}>
            <button onClick={() => toggleArtifacts("artifact2")} type="button">
              Choose previous artifact
            </button>
            <button type="button" onClick={() => handleUploadClick("artifact2")}>Upload new Artifact</button>
            {artifactWindow && (
              <SelectPreviousArtifact
                setArtifact={
                  selectingArtifactSlot === "artifact1"
                    ? setArtifact1
                    : setArtifact2
                }
                setArtifactWindow={setArtifactWindow}
              />
            )}
            <input
              name="artifact2"
              type="file"
              ref={fileInputRef2}
              style={{ display: "none"}}
              onChange={(e) => uploadArtifact(e, setArtifact2)}
            />
            {artifact2 && (
              <div>
                <h3>Artifact 2</h3>
                <ArtifactRender artifact={artifact2} />
              </div>
            )}
            <label htmlFor="isAiGenerated">
              Is artifact ai generated?
              <input
                id="isAiGenerated1"
                name="isAiGenerated1"
                type="checkbox"
                checked={isAi2}
                onChange={(e) => setIsAi2(e.target.checked)}
              />
            </label>
          </div>
        </div>
        {error && <p>{error}</p>}
      </div>
    );

  return;
}
