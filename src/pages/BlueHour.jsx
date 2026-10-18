
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TiptapEditor from "../features/writing/TiptapEditor";
import styles from "./BlueHour.module.css";

const STORAGE_KEY = "sanctuary-blue-hour";

function loadContent() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return "";

    try {
      const parsed = JSON.parse(saved);
      return typeof parsed === "string" ? parsed : parsed.content || "";
    } catch {
      return saved;
    }
  } catch {
    return "";
  }
}

export default function BlueHour() {
  const [content, setContent] = useState(loadContent);
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    setSaved(false);

    const timeout = setTimeout(() => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            content,
            updatedAt: new Date().toISOString(),
          })
        );
        setSaved(true);
      } catch (error) {
        console.error("Could not save Blue Hour:", error);
      }
    }, 700);

    return () => clearTimeout(timeout);
  }, [content]);

  return (
    <main className={styles.room}>
      <div className={styles.atmosphere} aria-hidden="true">
        <div className={styles.moonGlow} />
        <div className={styles.moon} />
        <div className={styles.stars} />
        <div className={styles.ocean}>
          <div className={`${styles.wave} ${styles.waveOne}`} />
            <div className={`${styles.wave} ${styles.waveTwo}`} />
            <div className={`${styles.wave} ${styles.waveThree}`} />
          <div className={styles.reflection} />
        </div>
        <div className={styles.grain} />
        <div className={styles.vignette} />
      </div>

      <header className={styles.header}>
        <Link to="/sanctuaries" className={styles.back}>
          <span aria-hidden="true">←</span>
          All sanctuaries
        </Link>

        <span className={styles.brand}>WRITER'S COMM</span>

        <span className={styles.status}>
          <span
            className={`${styles.statusDot} ${
              saved ? styles.isSaved : ""
            }`}
          />
          {saved ? "SAVED LOCALLY" : "SAVING..."}
        </span>
      </header>

      <section className={styles.content}>
        <span className={styles.eyebrow}>
          SANCTUARY NO. 04 · BETWEEN LIGHT AND DARK
        </span>

        <h1>
          Blue <em>Hour.</em>
        </h1>

        <p className={styles.subtitle}>
          That brief, beautiful hour when the world has not
          quite let go of the day, and the night has not yet
          asked you to explain yourself.
        </p>

        <div className={styles.divider}>
          <span>✳</span>
        </div>

        <div className={styles.prompt}>
          <span className={styles.promptLabel}>A LITTLE PROMPT</span>
          <p>
            What are you carrying that you cannot quite put
            into words? If the ocean could hold it for you
            tonight, what would you finally let go of?
          </p>
        </div>

        <div className={styles.writingArea}>
          <div className={styles.editorLabel}>
            <span>YOUR PRIVATE JOURNAL</span>
            <span>LET THE TIDE TAKE ITS TIME</span>
          </div>

          <TiptapEditor
            content={content}
            onChange={setContent}
          />
        </div>

        <p className={styles.footerNote}>
          You don't have to understand every feeling before
          you're allowed to feel it.
        </p>
      </section>

      <footer className={styles.footer}>
        <span>FOR EVERYTHING WITHOUT A NAME</span>
        <span>04 / 06</span>
      </footer>
    </main>
  );
}
