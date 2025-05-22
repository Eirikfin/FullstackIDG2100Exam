


export default function StimuliInput({type}){

    //use radio buttons select correct answer for selectAi
    // drop down select for single artifact?
    if(type === "isAi") return(
        <div>
        <p>Upload artifact</p>
        <label htmlFor="isAiGenerated"> Is artifact ai generated?
        <input name="isAiGenerated" type="checkbox"/>
        </label>
        </div>
    )
    if(type === "selectAi") return(
        <div>
            <p>Upload artifacts</p>
            <label htmlFor="isAiGenerated"> Is artifact ai generated?
            <input name="isAiGenerated" type="checkbox"/>
            </label>
        </div>
    )
    
    return
}