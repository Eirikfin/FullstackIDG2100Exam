import { useEffect, useState } from "react";
import { ArtifactRender } from "../../../../../components/ArtifactRender/ArtifactRender";
import styles from "./previousArtifact.module.scss";
const apiUrl = import.meta.env.VITE_API_URL;

export function SelectPreviousArtifact({ setArtifact, setArtifactWindow }) {
  const [artifacts, setArtifacts] = useState([]);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${apiUrl}/api/v1/artifact/all?page=${page}`
        );

        const data = await response.json();

        if (!response.ok) {
          setError(data.message);
          throw Error("Failed to fetch artifacts");
        }

        setArtifacts(data.artifacts);
        setTotalPages(data.totalPages);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, [page]);

  const nextPage = () => {
    if (page == parseInt(totalPages)) {
      return;
    } else {
      setPage(page + 1);
    }
  };

  const previousPage = () => {
    if (page == 1) {
      return;
    } else {
      setPage(page - 1);
    }
  };

  return (
    <>
      {error && <p>{error}</p>}

      {artifacts.length > 0 ? (
        <div className={styles.container}>
          <button
            className={styles.close_btn}
            onClick={() => setArtifactWindow(false)}
          >
            Close
          </button>
          {artifacts.map((item) => (
            // role, tabIndex onKeyDown added for keyboard navigation
            <div
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  setArtifact(item.artifact);
                  setArtifactWindow(false);
                }
         
              }}
              onClick={() => {
                setArtifact(item.artifact);
                setArtifactWindow(false);
              }}
              className={styles.cell}
              key={item._id}
            >
              <ArtifactRender artifact={item.artifact} />
              <p>{item.artifact.name}</p>
            </div>
          ))}
          <br />
          <p>
            Page {page} out of {totalPages}
          </p>
          <button onClick={previousPage} type="button">
            Previous page
          </button>
          <button onClick={nextPage} type="button">
            Next page
          </button>
        </div>
      ) : (
        !error && <p>No artifacts found.</p>
      )}
    </>
  );
}
