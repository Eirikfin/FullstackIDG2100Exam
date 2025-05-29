import ProfileImage from "./components/ProfileImage/ProfileImage";
import { useEffect, useState } from "react";
import { useAuth } from "../../hooks/useAuth";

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
    <>
    
    <p>{user?.email}</p>
    <p>Role: {user?.role}</p>
    <ProfileImage accessToken={accessToken} user={user}/>
    </>
    )
}