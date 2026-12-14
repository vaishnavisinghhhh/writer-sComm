
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./MemoryShelf.module.css";

const sanctuaries = [
  {
    id: "rain-room",
    name: "Rain Room",
    key: "sanctuary-rain-room",
  },
  {
    id: "the-unsent",
    name: "The Unsent",
    key: "sanctuary-the-unsent",
  },
  {
    id: "golden-hour",
    name: "Golden Hour",
    key: "sanctuary-golden-hour",
  },
  {
    id: "the-overgrown",
    name: "The Overgrown",
    key: "sanctuary-the-overgrown",
  },
  {
    id: "blue-hour",
    name: "Blue Hour",
    key: "sanctuary-blue-hour",
  },
  {
    id: "somewhere-else",
    name: "Somewhere Else",
    key: "sanctuary-somewhere-else",
  },
];

function getPlainText(content = "") {
  return content
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function getSavedEntry(room) {
  try {
    const saved = localStorage.getItem(room.key);

    if (!saved) return null;

    let parsed;

    try {
      parsed = JSON.parse(saved);
    } catch {
      parsed = saved;
    }

    const isObject =
      parsed !== null &&
      typeof parsed === "object";

    const content = isObject
      ? parsed.content || ""
      : parsed;

    const title = isObject
      ? parsed.title || ""
      : "";

    const recipient = isObject
      ? parsed.recipient || ""
      : "";

    const updatedAt = isObject
      ? parsed.updatedAt || null
      : null;

    const plainText = getPlainText(content);

    if (!title.trim() && !plainText) return null;

    return {
      ...room,
      title: title.trim() || recipient.trim() || room.name,
      content,
      preview: plainText.slice(0, 180),
      updatedAt,
    };
  } catch (error) {
    console.error(`Could not read ${room.name}:`, error);
    return null;
  }
}

function formatDate(date) {
  if (!date) return "Date unavailable";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "Date unavailable";
  }

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function MemoryShelf() {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    function loadEntries() {
      const savedEntries = sanctuaries
        .map(getSavedEntry)
        .filter(Boolean)
        .sort((a, b) => {
          return new Date(b.updatedAt || 0) -
            new Date(a.updatedAt || 0);
        });

      setEntries(savedEntries);
    }

    loadEntries();

    window.addEventListener("storage", loadEntries);

    return () => {
      window.removeEventListener("storage", loadEntries);
    };
  }, []);

  return (
    <main className={styles.memoryShelf}>
      <header className={styles.header}>
        <Link to="/home" className={styles.back}>
          ← Home
        </Link>

        <span className={styles.brand}>WRITER'S COMM</span>
      </header>

      <section className={styles.introduction}>
        <span className={styles.eyebrow}>
          YOUR PRIVATE ARCHIVE
        </span>

        <h1>
          Memory <em>Shelf.</em>
        </h1>

        <p>
          Every thought you've left behind,
          every feeling you've tried to understand,
          and every little piece of yourself you've written down.
        </p>
      </section>

      <section className={styles.archive}>
        <div className={styles.archiveHeader}>
          <div>
            <span className={styles.sectionLabel}>
              THE COLLECTION
            </span>
            <h2>Your writings</h2>
          </div>

          <span className={styles.count}>
            {entries.length} {entries.length === 1 ? "ENTRY" : "ENTRIES"}
          </span>
        </div>

        {entries.length > 0 ? (
          <div className={styles.entryList}>
            {entries.map((entry) => (
              <Link
                to={`/sanctuaries/${entry.id}`}
                className={styles.entry}
                key={entry.id}
              >
                <div className={styles.entryMeta}>
                  <span>{entry.name}</span>
                  <span>{formatDate(entry.updatedAt)}</span>
                </div>

                <h3>{entry.title}</h3>

                <p>{entry.preview || "An unfinished thought..."}</p>

                <span className={styles.readLink}>
                  RETURN TO WRITING ↗
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <span>✳</span>
            <h3>Nothing here just yet.</h3>
            <p>
              Your saved writings will find their way here.
              Visit a Sanctuary and leave a few words behind.
            </p>
            <Link to="/sanctuaries">
              Explore your Sanctuaries ↗
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
