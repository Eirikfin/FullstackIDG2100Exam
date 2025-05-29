import { useState, useRef } from "react";
import { useAuth } from "@/hooks/useAuth";
import { ArtifactRender } from "@/components/ArtifactRender/ArtifactRender";
import { SelectPreviousArtifact } from "../SelectPreviousArtifact/SelectPreviousArtifact";
import Button from '@/components/Button/Button';
import styles from "./StimuliInput.module.scss";
import clsx from "clsx";

const apiUrl = import.meta.env.VITE_API_URL;

export default function StimuliInput({
	id,
	type,
	artifact1,
	artifact2,
	setArtifact1,
	setArtifact2,
	isAi1,
	isAi2,
	setIsAi1,
	setIsAi2,
	isClosed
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
		console.log("Clicked upload for", slot); // Add this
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
				<div className={styles.buttons}>
					{!isClosed && (<Button onClick={() => toggleArtifacts("artifact1")} title="Previous stimuli" style="square" size="small" />)}
					{!isClosed && (<Button onClick={() => handleUploadClick("isAi")} title="Upload new stimuli" style="square" size="small" variant="border" />)}
				</div>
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

				<div className={clsx(styles.artifact, { [styles.dashed]: !artifact1 })}>
					{artifact1 && (<ArtifactRender artifact={artifact1} />)}
				</div>

				<input
					name="artifact1"
					ref={fileInputRefIsAi}
					style={{display: "none"}}
					type="file"
					onChange={(e) => uploadArtifact(e, setArtifact1)}
					disabled={isClosed}
				/>

				<label htmlFor={`${id}-artifact1-checkbox`} className={styles.row}>
					AI-generated
					<input
						id={`${id}-artifact1-checkbox`}
						name={`${id}-artifact1-checkbox`}
						type="checkbox"
						checked={isAi1}
						onChange={(e) => setIsAi1(e.target.checked)}
						disabled={isClosed}
					/>
				</label>
		</div>
	);

	if (type === "selectAi")
		return (
		<div>
			<div className={styles.container}>
			<div className={styles.artifact__cont}>
				<div className={styles.buttons}>
					{!isClosed && (<Button onClick={() => toggleArtifacts("artifact1")} title="Previous stimuli" style="square" size="small" />)}
					{!isClosed && (<Button onClick={() => handleUploadClick("artifact1")} title="Upload new stimuli" style="square" size="small" variant="border" />)}
				</div>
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

				<div className={clsx(styles.artifact, { [styles.dashed]: !artifact1 })}>
					{artifact1 && (<ArtifactRender artifact={artifact1} />)}
				</div>

				<label htmlFor={`${id}-artifact1-checkbox`} className={styles.row}>
					AI-generated
					<input
						id={`${id}-artifact1-checkbox`}
						name={`${id}-artifact1-checkbox`}
						type="checkbox"
						checked={isAi1}
						onChange={(e) => setIsAi1(e.target.checked)}
						disabled={isClosed}
					/>
				</label>
			</div>
			<div className={styles.artifact__cont}>
				<div className={styles.buttons}>
					{!isClosed && (<Button onClick={() => toggleArtifacts("artifact2")} title="Previous stimuli" style="square" size="small" />)}
					{!isClosed && (<Button onClick={() => handleUploadClick("artifact2")} title="Upload new stimuli" style="square" size="small" variant="border" />)}
				</div>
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
				<div className={clsx(styles.artifact, { [styles.dashed]: !artifact2 })}>
					{artifact2 && (<ArtifactRender artifact={artifact2} />)}
				</div>
				<label htmlFor={`${id}-artifact2-checkbox`} className={styles.row}>
					AI-generated
					<input
						id={`${id}-artifact2-checkbox`}
						name={`${id}-artifact2-checkbox`}
						type="checkbox"
						checked={isAi2}
						onChange={(e) => setIsAi2(e.target.checked)}
						disabled={isClosed}
					/>
				</label>

			</div>
			</div>
			{error && <p>{error}</p>}
		</div>
	);

  return;
}
