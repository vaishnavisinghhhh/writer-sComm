import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TiptapEditor from "../features/writing/TiptapEditor";
import styles from "./GoldenHour.module.css";

const STORAGE_KEY = "sanctuary-golden-hour";

export default function GoldenHour() {
  const [content, setContent] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || "";
    } catch {
      return "";
    }
  });

  const [saved, setSaved] = useState(true);

  useEffect(() => {
    setSaved(false);

    const timeout = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, content);
        setSaved(true);
      } catch (error) {
        console.error("Could not save Golden Hour:", error);
      }
    }, 700);

    return () => clearTimeout(timeout);
  }, [content]);

  return (
    <main className={styles.room}>
      <div className={styles.sunlight} />
      <div className={styles.glow} />
      <div className={styles.grain} />

      <header className={styles.header}>
        <Link to="/sanctuaries" className={styles.back}>
          ← All sanctuaries
        </Link>

        <span className={styles.brand}>WRITER'S COMM</span>

        <span className={styles.status}>
          <span className={styles.statusDot} />
          {saved ? "SAVED LOCALLY" : "SAVING..."}
        </span>
      </header>

      <section className={styles.content}>
        <div className={styles.eyebrow}>
          SANCTUARY NO. 02 · A PLACE TO REMEMBER
        </div>

        <h1>
          Golden <em>Hour.</em>
        </h1>

        <p className={styles.subtitle}>
          Some moments never really leave us.
          They just learn how to live inside the light.
        </p>

        <div className={styles.divider}>
          <span>✳</span>
        </div>

        <div className={styles.prompt}>
          <span className={styles.promptLabel}>A LITTLE PROMPT</span>
          <p>
            If you could return to one ordinary day
            and live it once more, which day would you choose?
          </p>
        </div>

        <div className={styles.writingArea}>
          <div className={styles.editorLabel}>
            <span>YOUR PRIVATE JOURNAL</span>
            <span>TAKE YOUR TIME</span>
          </div>

          <TiptapEditor
            content={content}
            onChange={setContent}
          />
        </div>

        <p className={styles.footerNote}>
          No one is waiting for you here. Stay as long as you need.
        </p>
      </section>

      <footer className={styles.footer}>
        <span>THE HOURS WE KEEP</span>
        <span>02 / 06</span>
      </footer>
    </main>
  );
}
