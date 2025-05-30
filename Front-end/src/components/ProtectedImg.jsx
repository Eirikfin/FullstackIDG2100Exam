import { useState, useEffect } from 'react';

export default function ProtectedImg({ filename, accessToken, alt, ...props }) {
  const [blobUrl, setBlobUrl] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    let objectUrl = null;

    async function loadImage() {
      try {
        const res = await fetch(
          `http://localhost:4998/api/v1/uploads/${filename}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        if (!res.ok) {
          throw new Error(`Failed to load image: ${res.status}`);
        }
        const blob = await res.blob();
        objectUrl = URL.createObjectURL(blob);
        if (isMounted) setBlobUrl(objectUrl);
      } catch (err) {
        console.error(err);
        if (isMounted) setError(err);
      }
    }

    loadImage();

    return () => {
      isMounted = false;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [filename, accessToken]);

  if (error) return <span>Error loading image</span>;
  if (!blobUrl) return <span>Loading..</span>;
  return <img src={blobUrl} alt={alt || filename} {...props} />;
}