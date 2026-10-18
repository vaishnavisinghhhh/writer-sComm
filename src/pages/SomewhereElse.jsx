
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TiptapEditor from "../features/writing/TiptapEditor";
import styles from "./SomewhereElse.module.css";

const STORAGE_KEY = "sanctuary-somewhere-else";

function loadContent() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return "";

    const parsed = JSON.parse(saved);
    return typeof parsed === "string" ? parsed : parsed.content || "";
  } catch {
    return localStorage.getItem(STORAGE_KEY) || "";
  }
}

export default function SomewhereElse() {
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
        console.error("Could not save Somewhere Else:", error);
        setSaved(false);
      }
    }, 700);

    return () => clearTimeout(timeout);
  }, [content]);

  return (
    <main className={styles.page}>
      <div className={styles.dreamscape} aria-hidden="true">
        <div className={styles.grain} />
        <div className={styles.vignette} />

        <div className={styles.moonGlow} />
        <div className={styles.moon} />

        <div className={`${styles.star} ${styles.starOne}`} />
        <div className={`${styles.star} ${styles.starTwo}`} />
        <div className={`${styles.star} ${styles.starThree}`} />
        <div className={`${styles.star} ${styles.starFour}`} />
        <div className={`${styles.star} ${styles.starFive}`} />

        <div className={`${styles.mist} ${styles.mistOne}`} />
        <div className={`${styles.mist} ${styles.mistTwo}`} />
        <div className={`${styles.mist} ${styles.mistThree}`} />

        <div className={`${styles.island} ${styles.islandBack}`}>
          <span />
          <span />
          <span />
        </div>

        <div className={`${styles.island} ${styles.islandFront}`}>
          <span />
          <span />
          <span />
        </div>

        <div className={styles.distantHorizon} />
      </div>

      <header className={styles.header}>
        <Link to="/sanctuaries" className={styles.backLink}>
          <span>←</span> ALL SANCTUARIES
        </Link>

        <div className={styles.saveStatus}>
          <span
            className={`${styles.statusDot} ${
              saved ? styles.statusSaved : styles.statusSaving
            }`}
          />
          {saved ? "DREAM SAFELY KEPT" : "KEEPING YOUR DREAM"}
        </div>
      </header>

      <section className={styles.content}>
        <div className={styles.eyebrow}>
          <span>06</span>
          <span className={styles.eyebrowLine} />
          <span>A PLACE BEYOND HERE</span>
        </div>

        <h1 className={styles.title}>
          Somewhere
          <br />
          <em>Else.</em>
        </h1>

        <p className={styles.intro}>
          For the worlds you make when this one feels too small.
          For the people who never existed, the lives you almost lived,
          and every impossible thing you cannot stop imagining.
        </p>

        <div className={styles.divider}>
          <span>✳</span>
        </div>

        <div className={styles.writingSection}>
          <p className={styles.promptLabel}>
            A DOORWAY INTO ANOTHER WORLD
          </p>

          <p className={styles.prompt}>
            Imagine a place that could never exist.
            <br />
            <em>
              What would it feel like to finally arrive there?
            </em>
          </p>

          <div className={styles.editor}>
            <TiptapEditor
              content={content}
              onChange={setContent}
            />
          </div>
        </div>

        <footer className={styles.footer}>
          <span>NO RULES HERE. NOT EVEN THE RULES OF REALITY.</span>
          <span>TAKE AS LONG AS YOU NEED.</span>
        </footer>
      </section>
    </main>
  );
}
