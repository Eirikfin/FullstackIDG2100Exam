const apiUrl = import.meta.env.VITE_API_URL;

export function ArtifactRender({artifact}){
    //conditinally render based on media type:
    if(artifact.mediaType === "image"){
        return <img src={`${apiUrl}/${artifact?.path}`} alt={artifact?.name || 'Artifact'}/>
    }
    if(artifact.mediaType === "video"){
        return <video controls src={`${apiUrl}/${artifact?.path}`}></video>
    }
    if(artifact.mediaType === "audio"){
        return <audio controls src={`${apiUrl}/${artifact?.path}`}></audio>
    }
    if(artifact.mediaType === "text"){
        return <iframe src={`${apiUrl}/${artifact?.path}`} title="Artifact" frameborder="0"></iframe>
    }
    return <p>Unsuported media format</p>
}