
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./Write.module.css";
import TiptapEditor from "../features/writing/TiptapEditor";

export default function Write() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saved, setSaved] = useState(true);
  const [showPublish, setShowPublish] = useState(false);
  const [published, setPublished] = useState(false);
  const [publishing, setPublishing] = useState(false);

  // Load saved draft
  useEffect(() => {
    const savedDraft = localStorage.getItem("writersCommDraft");

    if (savedDraft) {
      try {
        const draft = JSON.parse(savedDraft);

        setTitle(draft.title || "");
        setContent(draft.content || "");
      } catch {
        localStorage.removeItem("writersCommDraft");
      }
    }
  }, []);

  // Automatically save draft
  useEffect(() => {
    if (!title && !content) {
      setSaved(true);
      return;
    }

    setSaved(false);

    const timer = setTimeout(() => {
      localStorage.setItem(
        "writersCommDraft",
        JSON.stringify({
          title,
          content,
          updatedAt: new Date().toISOString(),
        })
      );

      setSaved(true);
    }, 700);

    return () => clearTimeout(timer);
  }, [title, content]);

  // Calculate word count
  const wordCount = useMemo(() => {
    if (!content.trim()) return 0;

    const plainText = content.replace(/<[^>]*>/g, " ").trim();

    if (!plainText) return 0;

    return plainText.split(/\s+/).length;
  }, [content]);

  // Calculate character count
  const characterCount = useMemo(() => {
    const plainText = content.replace(/<[^>]*>/g, "");

    return plainText.length;
  }, [content]);

  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  const canPublish = title.trim() && content.trim();

  // Clear draft
  const handleClear = () => {
    const confirmed = window.confirm(
      "Clear this piece? This cannot be undone."
    );

    if (!confirmed) return;

    setTitle("");
    setContent("");
    localStorage.removeItem("writersCommDraft");
    setSaved(true);
  };

  // Publish story
  const handlePublish = async () => {
    if (!canPublish || publishing) return;

    // Get currently logged-in user
    const currentUserEmail = localStorage.getItem(
      "writersCommCurrentUser"
    );

    const users = JSON.parse(
      localStorage.getItem("writersCommUsers") || "{}"
    );

    const currentUser = users[currentUserEmail];
    const author = currentUser?.name?.trim();

    // Make sure writer has a name
    if (!author) {
      alert(
        "Your profile doesn't have a writer name. Please complete your profile before publishing."
      );
      return;
    }

    const newStory = {
      title: title.trim(),
      content: content.trim(),
      author,
      wordCount,
      readingTime,
      publishedAt: new Date().toISOString(),
    };

    try {
      setPublishing(true);

      const response = await fetch(
        "http://localhost:5000/api/stories",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newStory),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to publish story");
      }

      const publishedStory = await response.json();

      console.log("Published story:", publishedStory);

      localStorage.removeItem("writersCommDraft");

      setShowPublish(false);
      setPublished(true);
    } catch (error) {
      console.error("Publishing error:", error);
      alert("Could not publish your story. Please try again.");
    } finally {
      setPublishing(false);
    }
  };

  // Publication success screen
  if (published) {
    return (
      <main className={styles.successPage}>
        <div className={styles.noise} />
        <div className={styles.glowOne} />

        <div className={styles.successContent}>
          <span className={styles.successNumber}>01</span>

          <p className={styles.successLabel}>
            THE STORY IS OUT THERE
          </p>

          <h1>
            Your words
            <br />
            <em>have left the room.</em>
          </h1>

          <p className={styles.successText}>
            Your story is now part of the Comm.
            <br />
            Somewhere, someone might find it.
          </p>

          <div className={styles.successActions}>
            <Link to="/stories" className={styles.primaryAction}>
              Read the Comm
              <span>↗</span>
            </Link>

            <button
              type="button"
              className={styles.secondaryAction}
              onClick={() => navigate("/write")}
            >
              Write another
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.writePage}>
      <div className={styles.noise} />
      <div className={styles.glowOne} />
      <div className={styles.glowTwo} />

      <header className={styles.header}>
        <Link to="/" className={styles.brand}>
          writer's<span>Comm</span>
        </Link>

        <div className={styles.saveStatus}>
          <span
            className={`${styles.statusDot} ${
              saved ? styles.saved : styles.saving
            }`}
          />

          {saved ? "saved" : "saving..."}
        </div>

        <Link to="/home" className={styles.exit}>
          exit
          <span>↗</span>
        </Link>
      </header>

      <section className={styles.editor}>
        <div className={styles.editorTop}>
          <span className={styles.typeLabel}>PRIVATE DRAFT</span>

          <div className={styles.stats}>
            <span>{wordCount} words</span>
            <span>{characterCount} characters</span>
            <span>{readingTime} min read</span>
          </div>
        </div>

        <div className={styles.titleArea}>
          <span className={styles.smallLabel}>TITLE</span>

          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Untitled"
            className={styles.titleInput}
            spellCheck="true"
          />
        </div>

        <div className={styles.divider} />

        <TiptapEditor
          content={content}
          onChange={setContent}
        />

        <div className={styles.editorBottom}>
          <span>
            {wordCount === 0
              ? "Your words have a place here."
              : `${wordCount} ${
                  wordCount === 1 ? "word" : "words"
                } written.`}
          </span>

          <div className={styles.editorActions}>
            <button
              type="button"
              className={styles.clearButton}
              onClick={handleClear}
            >
              Clear draft
            </button>

            <button
              type="button"
              className={styles.publishButton}
              disabled={!canPublish || publishing}
              onClick={() => setShowPublish(true)}
            >
              Publish
              <span>↗</span>
            </button>
          </div>
        </div>
      </section>

      <aside className={styles.sideNote}>
        <span className={styles.sideNumber}>01</span>

        <p className={styles.sideLabel}>THE WRITING ROOM</p>

        <p className={styles.sideQuote}>
          "You don't have to know where the story is going.
          <br />
          You only have to write the next sentence."
        </p>

        <div className={styles.sideLine} />

        <span className={styles.sideHint}>
          Take your time.
        </span>
      </aside>

      <footer className={styles.footer}>
        <span>writer'sComm / writing studio</span>
        <span>words before everything</span>
      </footer>

      {showPublish && (
        <div
          className={styles.modalBackdrop}
          onClick={() => setShowPublish(false)}
        >
          <div
            className={styles.publishModal}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.modalClose}
              onClick={() => setShowPublish(false)}
            >
              ×
            </button>

            <span className={styles.modalLabel}>READY?</span>

            <h2>
              Let this one
              <br />
              <em>leave the room?</em>
            </h2>

            <p>
              Your story will become visible to the Comm
              and other writers will be able to discover it.
            </p>

            <div className={styles.modalPreview}>
              <span>{title.trim() || "Untitled"}</span>

              <small>
                {wordCount} words · {readingTime} min read
              </small>
            </div>

            <div className={styles.modalActions}>
              <button
                type="button"
                className={styles.cancelButton}
                onClick={() => setShowPublish(false)}
                disabled={publishing}
              >
                Keep private
              </button>

              <button
                type="button"
                className={styles.confirmPublish}
                onClick={handlePublish}
                disabled={publishing}
              >
                {publishing ? "Publishing..." : "Publish story"}
                {!publishing && <span>↗</span>}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
