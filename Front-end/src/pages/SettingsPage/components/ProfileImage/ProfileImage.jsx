import { useRef, useState } from 'react';
import Button from "../../../../components/Button/Button";
import styles from './profileImage.module.scss';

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
    className={styles.profileImage}
  />
) : (
  <img
    src={`${apiUrl}${user?.profilePicFilename}`}
    alt="Profile Picture"
    className={styles.profileImage}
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
