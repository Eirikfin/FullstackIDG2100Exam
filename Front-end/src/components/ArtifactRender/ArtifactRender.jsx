const apiUrl = import.meta.env.VITE_API_URL;
import styles from './ArtifactRender.module.scss';

export function ArtifactRender({ artifact }) {
    const artifactUrl = `${apiUrl}/api/v1/artifact/file/${encodeURIComponent(artifact.name)}?quizId=${artifact.quizId}`;

    if (artifact.mediaType === "image") {
        return (
            <img
                className={styles.artifact}
                src={artifactUrl}
                alt={artifact?.name || 'Artifact'}
                onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/aliaksei.jpg"; // fallback image
                }}
            />
        );
    }
    if (artifact.mediaType === "video") {
        return <video className={styles.artifact} controls src={artifactUrl}></video>;
    }

    if (artifact.mediaType === "audio") {
        return <audio className={styles.artifact} controls src={artifactUrl}></audio>;
    }

    if (artifact.mediaType === "text") {
        return <iframe className={styles.artifact} src={artifactUrl} title="Artifact" frameBorder="0"></iframe>;
    }

    return <p>Unsupported media format</p>;
}