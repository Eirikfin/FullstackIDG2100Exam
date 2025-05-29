import { useRef, useState } from 'react';
import Button from "../../../../components/Button/Button";

const apiUrl = import.meta.env.VITE_API_URL;

export default function ProfileImage({ user, accessToken }) {
  const [profileImg, setProfileImg] = useState(null);
  const fileInputRef = useRef(null); // Corrected from `userRef` to `useRef`

  const handleChangeImg = () => {
    fileInputRef.current.click(); // Trigger the hidden file input
  };

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setProfileImg(file); // For preview or later use

    try{
        const formData = new FormData();
        formData.append("file", file);
        
        const response = await fetch(`${apiUrl}/api/v1/user/profileimg/new`, {
            method: "PATCH",
            headers: {
                authorization: `bearer ${accessToken}`
            },
            body: formData
        });

        const data = await response.json();

        if(!response.ok){
            throw Error(data.error || "failed to update image");
        }

        console.log(data);
    }catch(err){
        console.log(err);
    }

    // OPTIONAL: You can upload the file here using fetch or axios
    // const formData = new FormData();
    // formData.append("profileImage", file);
    // await fetch(`${apiUrl}/upload`, { method: 'POST', body: formData });
  };

  return (
    <section>
      {user && (
        <>
          <p>Profile picture:</p>
        {profileImg ? (
  <img
    src={URL.createObjectURL(profileImg)}
    alt="Selected Profile"
    style={{ maxWidth: "200px", height: "auto" }}
  />
) : (
  <img
    src={`${apiUrl}${user?.profilePicFilename}`}
    alt="Profile Picture"
    style={{ maxWidth: "200px", height: "auto" }}
  />
)}
        <div>
          <Button onClick={handleChangeImg} title={"Change Profile Image"} />
        </div>
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleFileChange}
          />
        </>
      )}
    </section>
  );
}
