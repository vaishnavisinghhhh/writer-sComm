import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TiptapEditor from "../features/writing/TiptapEditor";
import styles from "./TheOvergrown.module.css";

const STORAGE_KEY = "sanctuary-the-overgrown";

export default function TheOvergrown() {
  const [content, setContent] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (!saved) return "";

      // Support both the original text format and JSON saves.
      try {
        const parsed = JSON.parse(saved);
        return typeof parsed === "string"
          ? parsed
          : parsed.content || "";
      } catch {
        return saved;
      }
    } catch {
      return "";
    }
  });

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
        console.error("Could not save The Overgrown:", error);
      }
    }, 700);

    return () => clearTimeout(timeout);
  }, [content]);

  return (
    <main className={styles.room}>
      <div className={styles.atmosphere} aria-hidden="true">
        <div className={styles.light} />
        <div className={styles.greenhouse} />
        <div className={`${styles.plant} ${styles.plantOne}`} />
        <div className={`${styles.plant} ${styles.plantTwo}`} />
        <div className={`${styles.plant} ${styles.plantThree}`} />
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
          <span className={styles.statusDot} />
          {saved ? "SAVED LOCALLY" : "SAVING..."}
        </span>
      </header>

      <section className={styles.content}>
        <div className={styles.eyebrow}>
          SANCTUARY NO. 03 · A PLACE TO GROW
        </div>

        <h1>
          The <em>Overgrown.</em>
        </h1>

        <p className={styles.subtitle}>
          Not everything left unattended is lost.
          Some things are simply learning how to grow
          without being watched.
        </p>

        <div className={styles.divider}>
          <span>✳</span>
        </div>

        <div className={styles.prompt}>
          <span className={styles.promptLabel}>
            A LITTLE PROMPT
          </span>

          <p>
            What part of you have you been leaving
            unattended, hoping it would simply stop
            needing you?
          </p>
        </div>

        <div className={styles.writingArea}>
          <div className={styles.editorLabel}>
            <span>YOUR PRIVATE JOURNAL</span>
            <span>LET IT GROW WILD</span>
          </div>

          <TiptapEditor
            content={content}
            onChange={setContent}
          />
        </div>

        <p className={styles.footerNote}>
          You do not have to prune every part of yourself
          into something presentable.
        </p>
      </section>

      <footer className={styles.footer}>
        <span>THINGS THAT GROW IN SILENCE</span>
        <span>03 / 06</span>
      </footer>
    </main>
  );
}
