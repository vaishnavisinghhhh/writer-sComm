
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import styles from "./StoryDetails.module.css";

function getPlainText(content = "") {
  return content.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function getReadingTime(content = "") {
  const words = getPlainText(content).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function getDate(date) {
  if (!date) return "A STORY FROM THE ARCHIVE";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getCommentDate(date) {
  if (!date) return "";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getCurrentUserName() {
  try {
    const email = localStorage.getItem("writersCommCurrentUser");
    const users = JSON.parse(localStorage.getItem("writersCommUsers") || "{}");
    return users[email]?.name?.trim() || "Reader";
  } catch {
    return "Reader";
  }
}

function getCurrentUserEmail() {
  return localStorage.getItem("writersCommCurrentUser") || "";
}

export default function StoryDetails() {
  const { id } = useParams();

  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [liking, setLiking] = useState(false);

  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [postingComment, setPostingComment] = useState(false);
  const [commentError, setCommentError] = useState("");

  const [subscribed, setSubscribed] = useState(false);
  const [subscriberCount, setSubscriberCount] = useState(0);
  const [subscribing, setSubscribing] = useState(false);

  useEffect(() => {
    const fetchStory = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:5000/api/stories/${id}`
        );

        if (!response.ok) {
          throw new Error("Story not found.");
        }

        const data = await response.json();

        setStory(data);
        setLikes(data.likes || 0);
        setComments(data.comments || []);
      } catch (err) {
        setError("We couldn't find this story.");
      } finally {
        setLoading(false);
      }
    };

    fetchStory();
  }, [id]);

  // Check whether the current reader subscribes to this writer
  useEffect(() => {
    if (!story?.author) return;

    const email = getCurrentUserEmail();

    if (!email) {
      setSubscribed(false);
      return;
    }

    const checkSubscription = async () => {
      try {
        const author = encodeURIComponent(story.author);

        const response = await fetch(
          `http://localhost:5000/api/authors/${author}/subscribe?email=${encodeURIComponent(email)}`
        );

        if (!response.ok) return;

        const data = await response.json();

        setSubscribed(data.subscribed);
        setSubscriberCount(data.count);
      } catch (err) {
        console.error("Could not check subscription:", err);
      }
    };

    checkSubscription();
  }, [story]);

  const handleLike = async () => {
    if (liked || liking) return;

    try {
      setLiking(true);

      const response = await fetch(
        `http://localhost:5000/api/stories/${id}/like`,
        { method: "POST" }
      );

      if (!response.ok) {
        throw new Error("Could not like this story.");
      }

      const data = await response.json();

      setLikes(data.likes);
      setLiked(true);
    } catch (err) {
      alert("Something went wrong. Please try again.");
    } finally {
      setLiking(false);
    }
  };

  const handleComment = async (event) => {
    event.preventDefault();

    const trimmedComment = commentText.trim();

    if (!trimmedComment) {
      setCommentError("Please write something before posting.");
      return;
    }

    try {
      setPostingComment(true);
      setCommentError("");

      const response = await fetch(
        `http://localhost:5000/api/stories/${id}/comments`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            author: getCurrentUserName(),
            text: trimmedComment,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Could not post your comment.");
      }

      const newComment = await response.json();

      setComments((previousComments) => [
        ...previousComments,
        newComment,
      ]);

      setCommentText("");
    } catch (err) {
      setCommentError("Couldn't post your comment. Please try again.");
    } finally {
      setPostingComment(false);
    }
  };

  const handleSubscribe = async () => {
    const email = getCurrentUserEmail();

    if (!email) {
      alert("Please log in before subscribing.");
      return;
    }

    try {
      setSubscribing(true);

      const response = await fetch(
        `http://localhost:5000/api/authors/${encodeURIComponent(story.author)}/subscribe`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      if (!response.ok) {
        throw new Error("Could not update subscription.");
      }

      const data = await response.json();

      setSubscribed(data.subscribed);
      setSubscriberCount(data.count);
    } catch (err) {
      alert("Something went wrong. Please try again.");
    } finally {
      setSubscribing(false);
    }
  };

  if (loading) {
    return <main className={styles.message}>Opening the story...</main>;
  }

  if (error || !story) {
    return (
      <main className={styles.message}>
        <p>{error || "Story not found."}</p>
        <Link to="/stories">Return to the archive ↗</Link>
      </main>
    );
  }

  return (
    <main className={styles.storyPage}>
      <div className={styles.noise} />

      <nav className={styles.navbar}>
        <Link to="/" className={styles.brand}>
          writer's<span>Comm</span>
        </Link>

        <Link to="/stories" className={styles.backLink}>
          ← back to stories
        </Link>
      </nav>

      <article className={styles.article}>
        <header className={styles.articleHeader}>
          <p className={styles.eyebrow}>
            FROM THE WRITER'S COMM ARCHIVE
          </p>

          <h1>{story.title}</h1>

          <div className={styles.authorInfo}>
            <span className={styles.authorName}>
              By {story.author || "Unknown writer"}
            </span>

            <div className={styles.metadata}>
              <span>{getDate(story.publishedAt)}</span>
              <span className={styles.separator}>/</span>
              <span>{getReadingTime(story.content)} MIN READ</span>
            </div>
          </div>

          <div className={styles.headerLine} />
        </header>

        <div
          className={styles.articleContent}
          dangerouslySetInnerHTML={{ __html: story.content }}
        />

        {/* Like button */}

        <div className={styles.likeSection}>
          <button
            className={`${styles.likeButton} ${liked ? styles.liked : ""}`}
            onClick={handleLike}
            disabled={liked || liking}
            aria-pressed={liked}
          >
            <span>{liked ? "♥" : "♡"}</span>
            {liked ? "Liked" : "Like"}
          </button>

          <span className={styles.likeCount}>
            {likes} {likes === 1 ? "like" : "likes"}
          </span>
        </div>

        {/* Comments */}

        <section className={styles.commentsSection}>
          <h2>Conversation</h2>

          <p className={styles.commentsSubtitle}>
            Thoughts, reflections, and words from readers.
          </p>

          <form onSubmit={handleComment} className={styles.commentForm}>
            <textarea
              value={commentText}
              onChange={(event) => setCommentText(event.target.value)}
              placeholder="Share your thoughts..."
              rows="4"
              maxLength="2000"
            />

            {commentError && (
              <p className={styles.commentError}>{commentError}</p>
            )}

            <button
              type="submit"
              className={styles.commentSubmit}
              disabled={postingComment || !commentText.trim()}
            >
              {postingComment ? "Posting..." : "Post comment"}
            </button>
          </form>

          <div className={styles.commentList}>
            {comments.length === 0 ? (
              <p className={styles.noComments}>
                No comments yet. Be the first to share your thoughts.
              </p>
            ) : (
              comments.map((comment) => (
                <div className={styles.comment} key={comment.id}>
                  <div className={styles.commentHeader}>
                    <span className={styles.commentAuthor}>
                      {comment.author}
                    </span>

                    <span className={styles.commentDate}>
                      {getCommentDate(comment.createdAt)}
                    </span>
                  </div>

                  <p className={styles.commentText}>{comment.text}</p>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Subscribe to writer */}

        <section className={styles.subscribeSection}>
          <p className={styles.subscribeEyebrow}>ENJOYED THIS STORY?</p>

          <h2>Words worth returning to.</h2>

          <p className={styles.subscribeDescription}>
            Subscribe to {story.author || "this writer"} to stay connected
            with their writing.
          </p>

          <button
            className={styles.subscribeButton}
            onClick={handleSubscribe}
            disabled={subscribing || !story.author}
          >
            {subscribing
              ? "Please wait..."
              : subscribed
              ? "✓ Subscribed"
              : "Subscribe"}
          </button>

          <span className={styles.subscriberCount}>
            {subscriberCount}{" "}
            {subscriberCount === 1 ? "subscriber" : "subscribers"}
          </span>
        </section>

        <footer className={styles.articleFooter}>
          <span>END OF STORY</span>
          <Link to="/stories">Explore more stories ↗</Link>
        </footer>
      </article>
    </main>
  );
}
