
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Stories.module.css";
import API_URL from "../api";

function getPlainText(content = "") {
  return content
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function getExcerpt(content = "") {
  const text = getPlainText(content);

  if (text.length <= 200) return text || "A story left here in silence.";

  return text.slice(0, 200).trim() + "...";
}

function getReadingTime(story) {
  if (story.readingTime) return story.readingTime;

  const words = getPlainText(story.content).split(/\s+/).filter(Boolean).length;

  return Math.max(1, Math.ceil(words / 200));
}

function getDate(date) {
  if (!date) return "Recently published";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Recently published";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function Stories() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const response = await fetch(`${API_URL}/api/stories`);

        if (!response.ok) {
          throw new Error("Unable to load stories.");
        }

        const data = await response.json();
        const sortedStories = [...data].sort(
            (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
        );

        setStories(sortedStories);
      } catch (err) {
        console.error("Stories fetch error:", err);
        setError("The stories couldn't be reached. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchStories();
  }, []);

  return (
    <main className={styles.storiesPage}>
      <nav className={styles.navbar}>
        <Link to="/" className={styles.brand}>
          writer's<span>Comm</span>
        </Link>

        <div className={styles.navLinks}>
          <Link to="/home">home</Link>
          <Link to="/stories" className={styles.active}>stories</Link>
          <Link to="/sanctuaries">sanctuaries</Link>
          <Link to="/memory">memory shelf</Link>
        </div>

        <Link to="/write" className={styles.writeLink}>
          write
        </Link>
      </nav>

      <section className={styles.archive}>
        <div className={styles.archiveHeader}>
          <div>
            <h1>Stories</h1>
            <p>Words shared by our community.</p>
          </div>

          <span>
            {stories.length} {stories.length === 1 ? "story" : "stories"}
          </span>
        </div>

        {loading ? (
          <p className={styles.message}>Gathering stories...</p>
        ) : error ? (
          <p className={styles.message}>{error}</p>
        ) : stories.length === 0 ? (
          <div className={styles.emptyState}>
            <h2>Nothing here just yet.</h2>
            <p>Be the first to share something.</p>
            <Link to="/write">Write a story</Link>
          </div>
        ) : (
          <div className={styles.storyList}>
            {stories.map((story) => (
              <article className={styles.storyCard} key={story.id}>
                <div className={styles.storyMeta}>
                  <span>{story.author || "Unknown writer"}</span>
                  <span>{getDate(story.publishedAt)}</span>
                  <span>{getReadingTime(story)} min read</span>
                </div>

                <Link
                  to={`/stories/${story.id}`}
                  className={styles.storyTitle}
                >
                  {story.title}
                </Link>

                <p className={styles.storyExcerpt}>
                  {getExcerpt(story.content)}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className={styles.footer}>
        <span>writer'sComm</span>
        <span>words / memories / stories</span>
      </footer>
    </main>
  );
}
