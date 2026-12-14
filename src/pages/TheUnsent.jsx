
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TiptapEditor from "../features/writing/TiptapEditor";
import styles from "./TheUnsent.module.css";

const letterTypes = [
  "Things I never said",
  "Someone I miss",
  "My younger self",
  "A goodbye",
  "Words I cannot send",
];

const prompts = {
  "Things I never said":
    "If I could tell you one thing without fear, it would be...",
  "Someone I miss":
    "I still find you in the smallest, strangest places...",
  "My younger self":
    "There are things I wish someone had told you...",
  "A goodbye":
    "I think this is where I finally let go...",
  "Words I cannot send":
    "You will probably never read this, but...",
};

export default function TheUnsent() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [recipient, setRecipient] = useState("");
  const [letterType, setLetterType] = useState(letterTypes[0]);
  const [isSealed, setIsSealed] = useState(false);
  const [isFolding, setIsFolding] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [saveStatus, setSaveStatus] = useState("Opening your letters");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("sanctuary-the-unsent");

      if (saved) {
        const parsed = JSON.parse(saved);

        setTitle(parsed.title || "");
        setContent(parsed.content || "");
        setRecipient(parsed.recipient || "");
        setLetterType(parsed.letterType || letterTypes[0]);
        setIsSealed(parsed.isSealed || false);
      }
    } catch (error) {
      console.error("Could not load your letter:", error);
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;

    setSaveStatus("Saving privately...");

    const timer = setTimeout(() => {
      try {
        localStorage.setItem(
          "sanctuary-the-unsent",
          JSON.stringify({
            title,
            content,
            recipient,
            letterType,
            isSealed,
            updatedAt: new Date().toISOString(),
          })
        );

        setSaveStatus("Saved on this device");
      } catch (error) {
        console.error("Could not save your letter:", error);
        setSaveStatus("Could not save");
      }
    }, 700);

    return () => clearTimeout(timer);
  }, [title, content, recipient, letterType, isSealed, loaded]);

  function foldAndSeal() {
    if (isFolding || isSealed) return;

    setIsFolding(true);

    setTimeout(() => {
      setIsFolding(false);
      setIsSealed(true);
    }, 1500);
  }

  function unsealLetter() {
    setIsSealed(false);
  }

  return (
    <main className={styles.unsent}>
      <div className={styles.atmosphere} aria-hidden="true">
        <div className={styles.candleGlow} />
        <div className={styles.shadowGlow} />
        <div className={styles.grain} />
      </div>

      <header className={styles.header}>
        <Link to="/sanctuaries" className={styles.back}>
          <span aria-hidden="true">←</span>
          <span>Sanctuaries</span>
        </Link>

        <Link to="/sanctuaries/the-unsent" className={styles.wordmark}>
          WRITER'S COMM
        </Link>

        <span className={styles.headerIndex}>NO. 05</span>
      </header>

      <section className={styles.introduction}>
        <span className={styles.eyebrow}>
          THE PRIVATE CORRESPONDENCE ROOM
        </span>

        <h1>
          The <em>Unsent.</em>
        </h1>

        <p>
          For all the words that never found their way
          <br className={styles.desktopBreak} />
          to the person they belonged to.
        </p>

        <div className={styles.introOrnament} aria-hidden="true">
          <span />
          <span>✳</span>
          <span />
        </div>
      </section>

      <section className={styles.letterLayout}>
        <aside className={styles.sidebar}>
          <span className={styles.sectionNumber}>01 / INTENTION</span>

          <h2>Who is this for?</h2>

          <p className={styles.sidebarDescription}>
            You don't need an address to write a letter.
          </p>

          <div className={styles.typeList}>
            {letterTypes.map((type, index) => (
              <button
                key={type}
                type="button"
                className={`${styles.typeButton} ${
                  letterType === type ? styles.typeSelected : ""
                }`}
                onClick={() => setLetterType(type)}
                aria-pressed={letterType === type}
              >
                <span className={styles.typeIndex}>0{index + 1}</span>
                <span>{type}</span>
                {letterType === type && (
                  <span className={styles.typeMark}>↗</span>
                )}
              </button>
            ))}
          </div>

          <div className={styles.sidebarNote}>
            <span className={styles.noteStar}>✳</span>
            <p>
              This letter doesn't have to be beautiful.
              It only has to be honest.
            </p>
          </div>
        </aside>

        <div
          className={`${styles.letter} ${
            isFolding ? styles.folding : ""
          }`}
        >
          {isSealed ? (
            <div className={styles.sealedView}>
              <div className={styles.envelope}>
                <div className={styles.envelopeBack} />
                <div className={styles.envelopeFlap} />
                <div className={styles.envelopeFront} />
                <div className={styles.envelopeSeal}>✦</div>
              </div>

              <span className={styles.sealedLabel}>PRIVATE CORRESPONDENCE</span>
              <h2>Your letter has been sealed.</h2>
              <p>
                Some words are safer when they remain folded.
              </p>

              <button
                type="button"
                className={styles.unsealButton}
                onClick={unsealLetter}
              >
                Open your letter
              </button>
            </div>
          ) : (
            <>
              <div className={styles.paperTop}>
                <div className={styles.paperIdentity}>
                  <span className={styles.paperSymbol}>W.</span>
                  <div>
                    <span>PRIVATE CORRESPONDENCE</span>
                    <span>NEVER SENT · NEVER RUSHED</span>
                  </div>
                </div>

                <span className={styles.paperDate}>
                  {new Date().toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>

              <div className={styles.letterFields}>
                <label className={styles.recipientField}>
                  <span>DEAR</span>
                  <input
                    value={recipient}
                    onChange={(event) => setRecipient(event.target.value)}
                    placeholder="Whoever needs to hear this..."
                    aria-label="Letter recipient"
                  />
                </label>

                <label className={styles.subjectField}>
                  <span>SUBJECT</span>
                  <input
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="A few words to begin with..."
                    aria-label="Letter subject"
                  />
                </label>
              </div>

              <div className={styles.promptCard}>
                <span>IF YOU NEED A BEGINNING</span>
                <p>{prompts[letterType]}</p>
              </div>

              <div className={styles.editor}>
                <TiptapEditor
                  content={content}
                  onChange={setContent}
                />
              </div>

              <div className={styles.letterClosing}>
                <span>With everything I never said,</span>
                <span className={styles.closingMark}>—</span>
              </div>

              <div className={styles.paperBottom}>
                <span className={styles.saveStatus}>
                  <span className={styles.statusDot} />
                  {loaded ? saveStatus : "Opening your letters"}
                </span>

                <button
                  type="button"
                  className={styles.sealButton}
                  onClick={foldAndSeal}
                  disabled={isFolding}
                >
                  <span className={styles.sealIcon}>
                    {isFolding ? "✧" : "◈"}
                  </span>
                  {isFolding ? "Folding..." : "Fold & seal"}
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      <footer className={styles.footer}>
        <span>THE UNSENT / 05</span>
        <p>Some letters are meant to be written, not delivered.</p>
        <Link to="/sanctuaries">Return to your world ↗</Link>
      </footer>
    </main>
  );
}
