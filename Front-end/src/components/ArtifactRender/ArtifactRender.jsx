const apiUrl = import.meta.env.VITE_API_URL;
import styles from './ArtifactRender.module.scss';

export function ArtifactRender({artifact}){
    //conditinally render based on media type:
    if (artifact.mediaType === "image"){
        return <img className={styles.artifact} src={`${apiUrl}/${artifact?.path}`} alt={artifact?.name || 'Artifact'}
        onError={(e) => {
        e.target.onerror = null;
        e.target.src = "/aliaksei.jpg"; // Or any local/public fallback image
  }}
        />
    }
    if (artifact.mediaType === "video") {
        return <video className={styles.artifact} controls src={`${apiUrl}/${artifact?.path}`}></video>
    }

    if (artifact.mediaType === "audio") {
        return <audio className={styles.artifact} controls src={`${apiUrl}/${artifact?.path}`}></audio>
    }

    if (artifact.mediaType === "text") {
        return <iframe className={styles.artifact} src={`${apiUrl}/${artifact?.path}`} title="Artifact" frameBorder="0"></iframe>
    }

    return <p>Unsupported media format</p>
}