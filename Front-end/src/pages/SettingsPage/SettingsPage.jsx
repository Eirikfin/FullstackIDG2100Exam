import ProfileImage from "./components/ProfileImage/ProfileImage";
import { useEffect, useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import UpdateBio from "./components/UpdateBio/UpdateBio";
import styles from "./Setting.module.scss";
const apiUrl = import.meta.env.VITE_API_URL;


export default function SettingsPage() {
  const [user, setUser] = useState({});

  const { accessToken } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${apiUrl}/api/v1/user/userinfo`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${accessToken}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw Error(data.error || "failed to get user");
        }

        setUser(data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();

  }, []);
  return (
    <><div className={styles.settingsContainer}>
      <ProfileImage accessToken={accessToken} user={user} /> 
      </div>

      <div className={styles.settingsTextContainer}>
      <p className={styles.settingsText}>First name: {user?.firstname}</p> 
      <p className={styles.settingsText}>Last name: {user?.lastname}</p> 
      <p className={styles.settingsText}>Role: {user?.role}</p>
      </div>
      <div className={styles.settingsBioContainer}>
      <UpdateBio accessToken={accessToken} />
      </div>
    </>
  )
}