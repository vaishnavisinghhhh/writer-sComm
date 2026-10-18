
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import TiptapEditor from "../features/writing/TiptapEditor";
import TheUnsent from "./TheUnsent";
import GoldenHour from "./GoldenHour";
import TheOvergrown from "./TheOvergrown";
import styles from "./Sanctuary.module.css";
import BlueHour from "./BlueHour";
import SomewhereElse from "./SomewhereElse";

const rainDrops = Array.from({ length: 55 }, (_, index) => ({
  id: index,
  left: `${Math.random() * 100}%`,
  delay: `${Math.random() * 4}s`,
  duration: `${1.5 + Math.random() * 2}s`,
  height: `${25 + Math.random() * 35}px`,
}));

// RAIN ROOM — existing behaviour and design.
function RainRoom() {
  const { id } = useParams();
  const roomRef = useRef(null);
  const audioRef = useRef(null);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [soundOn, setSoundOn] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setTitle("");
    setContent("");

    try {
      const saved = localStorage.getItem(`sanctuary-${id}`);

      if (saved) {
        const parsed = JSON.parse(saved);
        setTitle(parsed.title || "");
        setContent(parsed.content || "");
      }
    } catch (error) {
      console.error("Could not load writing:", error);
    }

    setLoaded(true);
  }, [id]);

  useEffect(() => {
    if (!loaded || id !== "rain-room") return;

    const timer = setTimeout(() => {
      try {
        localStorage.setItem(
          `sanctuary-${id}`,
          JSON.stringify({
            title,
            content,
            updatedAt: new Date().toISOString(),
          })
        );
      } catch (error) {
        console.error("Could not save writing:", error);
      }
    }, 700);

    return () => clearTimeout(timer);
  }, [id, title, content, loaded]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const handlePointerMove = (event) => {
    if (!roomRef.current) return;

    const bounds = roomRef.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    const room = roomRef.current;

    room.style.setProperty("--px-far-x", `${x * -12}px`);
    room.style.setProperty("--px-far-y", `${y * -8}px`);
    room.style.setProperty("--px-mid-x", `${x * -22}px`);
    room.style.setProperty("--px-mid-y", `${y * -14}px`);
    room.style.setProperty("--px-near-x", `${x * -35}px`);
    room.style.setProperty("--px-near-y", `${y * -22}px`);
  };

  const handlePointerLeave = () => {
    if (!roomRef.current) return;

    const room = roomRef.current;

    room.style.setProperty("--px-far-x", "0px");
    room.style.setProperty("--px-far-y", "0px");
    room.style.setProperty("--px-mid-x", "0px");
    room.style.setProperty("--px-mid-y", "0px");
    room.style.setProperty("--px-near-x", "0px");
    room.style.setProperty("--px-near-y", "0px");
  };

  const toggleSound = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (soundOn) {
      audio.pause();
      setSoundOn(false);
      return;
    }

    try {
      await audio.play();
      setSoundOn(true);
    } catch (error) {
      console.error("Could not play rain audio:", error);
      setSoundOn(false);
    }
  };

  return (
    <main
      ref={roomRef}
      className={styles.room}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className={styles.background} aria-hidden="true">
        <div className={styles.ambientFar} />
        <div className={styles.ambientMid} />
        <div className={styles.ambientNear} />
        <div className={styles.wallShadow} />

        <div className={styles.rainGlass}>
          <div className={styles.rain}>
            {rainDrops.map((drop) => (
              <span
                key={drop.id}
                className={styles.raindrop}
                style={{
                  left: drop.left,
                  height: drop.height,
                  animationDelay: drop.delay,
                  animationDuration: drop.duration,
                }}
              />
            ))}
          </div>
        </div>

        <div className={styles.grain} />
        <div className={styles.vignette} />
      </div>

      <header className={styles.header}>
        <Link to="/sanctuaries" className={styles.back}>
          <span aria-hidden="true">←</span>
          Sanctuaries
        </Link>

        <div className={styles.roomName}>
          <span className={styles.roomNumber}>01</span>
          <div>
            <p>YOUR PRIVATE SPACE</p>
            <h1>Rain Room</h1>
          </div>
        </div>

        <button
          type="button"
          className={`${styles.soundButton} ${
            soundOn ? styles.soundActive : ""
          }`}
          onClick={toggleSound}
          aria-pressed={soundOn}
          aria-label={
            soundOn ? "Turn rain sound off" : "Turn rain sound on"
          }
        >
          <span className={styles.soundIcon}>
            {soundOn ? "◖)))" : "◖"}
          </span>
          <span>Rain {soundOn ? "on" : "off"}</span>
        </button>
      </header>

      <section className={styles.writingRoom}>
        <div className={styles.writingHeader}>
          <div>
            <span className={styles.privateLabel}>
              A PLACE TO THINK
            </span>
            <p className={styles.prompt}>
              Some words arrive only when the world gets quiet.
            </p>
          </div>

          <span className={styles.savedLabel}>
            {loaded ? "Saved locally" : "Opening"}
          </span>
        </div>

        <div className={styles.titleArea}>
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Begin anywhere..."
            aria-label="Writing title"
          />
        </div>

        <div className={styles.editor}>
          <TiptapEditor content={content} onChange={setContent} />
        </div>

        <footer className={styles.writingFooter}>
          <span>
            {content.trim()
              ? "Keep going."
              : "There is no need to hurry."}
          </span>
          <span>RAIN ROOM / 01</span>
        </footer>
      </section>

      <div className={styles.bottomShadow} aria-hidden="true" />

      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}audio/rain.mp3`}
        loop
        preload="none"
        onError={() => setSoundOn(false)}
      />
    </main>
  );
}

// SANCTUARY ROUTER
export default function Sanctuary() {
  const { id } = useParams();

  if (id === "the-unsent") {
    return <TheUnsent />;
  }

  if (id === "rain-room") {
    return <RainRoom />;
  }

  if (id === "golden-hour") {
    return <GoldenHour />;
  }

  if (id === "the-overgrown") {
    return <TheOvergrown />;
  }
  if (id === "blue-hour") {
    return <BlueHour />;
  }
  if (id === "somewhere-else") return <SomewhereElse />;


  return (
    <main className={styles.notFound}>
      <span>WRITER'S COMM / SANCTUARIES</span>
      <h1>This room is still a dream.</h1>
      <Link to="/sanctuaries">
        ← Return to sanctuaries
      </Link>
    </main>
  );
}
