
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import TiptapEditor from "../features/writing/TiptapEditor";
import TheUnsent from "./TheUnsent";
import GoldenHour from "./GoldenHour";
import TheOvergrown from "./TheOvergrown";
import BlueHour from "./BlueHour";
import SomewhereElse from "./SomewhereElse";
import styles from "./Sanctuary.module.css";

const rainDrops = Array.from({ length: 55 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  delay: `${-((index * 13) % 17)}s`,
  duration: `${1.7 + ((index * 7) % 16) / 10}s`,
  height: `${12 + ((index * 11) % 22)}px`,
}));

const fireflies = Array.from({ length: 30 }, (_, index) => ({
  id: index,
  left: `${(index * 47 + 7) % 100}%`,
  top: `${(index * 31 + 11) % 92}%`,
  delay: `${-((index * 3) % 12)}s`,
  duration: `${7 + ((index * 5) % 9)}s`,
}));

function RainWorld() {
  return (
    <>
      <div className={styles.worldLayer} aria-hidden="true">
        <svg
          className={styles.worldArtwork}
          viewBox="0 0 1600 1000"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="rr-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#101f30" />
              <stop offset="50%" stopColor="#263e48" />
              <stop offset="100%" stopColor="#53614f" />
            </linearGradient>
            <linearGradient id="rr-moon" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff3cf" />
              <stop offset="100%" stopColor="#c9c5a2" />
            </linearGradient>
            <linearGradient id="rr-hill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#40564b" />
              <stop offset="100%" stopColor="#172b2a" />
            </linearGradient>
            <linearGradient id="rr-foreground" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#243c34" />
              <stop offset="100%" stopColor="#0d1b1c" />
            </linearGradient>
            <radialGradient id="rr-moon-glow">
              <stop offset="0%" stopColor="#f8e9bb" stopOpacity=".35" />
              <stop offset="100%" stopColor="#f8e9bb" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="rr-lantern">
              <stop offset="0%" stopColor="#ffdf93" stopOpacity=".7" />
              <stop offset="100%" stopColor="#ffdf93" stopOpacity="0" />
            </radialGradient>
            <filter id="rr-soft-glow">
              <feGaussianBlur stdDeviation="9" />
            </filter>
          </defs>

          <rect width="1600" height="1000" fill="url(#rr-sky)" />

          {/* Moonlight and distant stars */}
          <circle cx="1270" cy="185" r="190" fill="url(#rr-moon-glow)" />
          <circle cx="1270" cy="185" r="68" fill="url(#rr-moon)" />
          <circle cx="1247" cy="166" r="11" fill="#9eaa93" opacity=".18" />
          <circle cx="1293" cy="205" r="17" fill="#9eaa93" opacity=".14" />
          <circle cx="1290" cy="155" r="6" fill="#9eaa93" opacity=".18" />

          {Array.from({ length: 42 }, (_, i) => (
            <circle
              key={i}
              cx={(i * 137 + 31) % 1580 + 10}
              cy={(i * 71 + 24) % 370 + 12}
              r={i % 5 === 0 ? 2 : 1.15}
              fill="#fff0c9"
              opacity={0.22 + (i % 5) * 0.1}
            />
          ))}

          {/* Layered hills create distance */}
          <path
            d="M0 470 Q170 330 335 435 T690 410 T1030 430 T1370 365 T1600 420 V1000 H0Z"
            fill="#344c4b"
            opacity=".75"
          />
          <path
            d="M0 540 Q180 420 365 505 T720 470 T1060 520 T1390 450 T1600 500 V1000 H0Z"
            fill="#273f3b"
          />
          <path
            d="M0 625 Q220 510 420 595 T810 555 T1180 600 T1600 540 V1000 H0Z"
            fill="url(#rr-hill)"
          />

          {/* The little cottage at the edge of the forest */}
          <g className={styles.cottage}>
            <path d="M125 555 L260 430 L395 555Z" fill="#172827" />
            <path d="M145 548 L260 452 L375 548Z" fill="#5d6550" />
            <path d="M163 550 V670 H358 V550Z" fill="#26332c" />
            <path d="M153 550 H368" stroke="#b1a47c" strokeWidth="5" opacity=".7" />
            <path d="M230 670 V595 Q260 562 290 595 V670Z" fill="#171f1c" />
            <rect x="180" y="574" width="36" height="39" rx="2" fill="#f2c77d" />
            <rect x="305" y="574" width="31" height="39" rx="2" fill="#eac17c" />
            <path d="M198 574 V613 M180 593 H216 M320 574 V613 M305 593 H336"
              stroke="#594a37" strokeWidth="3" />
            <circle cx="198" cy="594" r="45" fill="url(#rr-lantern)" opacity=".35" />
            <path d="M160 670 Q260 644 365 672" stroke="#819075" strokeWidth="3" fill="none" opacity=".5" />
          </g>

          {/* Tall old trees frame the landscape instead of covering the writing */}
          <g className={styles.leftTrees}>
            <path d="M-20 1000 Q48 710 27 445 Q18 300 83 178 Q64 360 102 450 Q125 575 82 1000Z"
              fill="#101e1c" />
            <path d="M35 435 Q95 335 185 315 Q108 365 83 470Z" fill="#142622" />
            <path d="M54 340 Q10 255 7 206 Q58 259 71 310Z" fill="#1b3029" />
            <path d="M69 250 Q115 180 165 168 Q105 222 80 286Z" fill="#20382e" />
            <path d="M80 510 Q154 445 218 456 Q149 482 95 548Z" fill="#1a2d26" />
          </g>

          <g className={styles.rightTrees}>
            <path d="M1620 1000 Q1540 730 1574 490 Q1590 350 1515 230 Q1540 400 1494 510 Q1460 680 1510 1000Z"
              fill="#101e1c" />
            <path d="M1540 450 Q1460 340 1370 330 Q1450 385 1498 480Z" fill="#142622" />
            <path d="M1534 320 Q1580 240 1595 190 Q1542 244 1520 290Z" fill="#1b3029" />
            <path d="M1505 550 Q1435 490 1370 510 Q1430 520 1492 585Z" fill="#1a2d26" />
          </g>

          {/* Glowing plants at the foot of the trees */}
          <g className={styles.glowingPlants}>
            <ellipse cx="96" cy="820" rx="75" ry="85" fill="#b8bd7c" opacity=".08" />
            <path d="M80 870 Q42 814 52 778 Q97 805 80 870Z" fill="#70885c" />
            <path d="M90 900 Q105 826 149 812 Q133 868 90 900Z" fill="#718a61" />
            <path d="M1450 880 Q1405 825 1422 785 Q1466 817 1450 880Z" fill="#70885c" />
            <path d="M1475 900 Q1490 826 1535 817 Q1516 869 1475 900Z" fill="#718a61" />
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i} transform={`translate(${105 + i * 25} ${900 - (i % 2) * 17})`}>
                <path d="M0 0 V-35" stroke="#8d9a68" strokeWidth="2" />
                <circle cx="0" cy="-38" r="7" fill="#f0ce91" opacity=".85" />
                <circle cx="0" cy="-38" r="18" fill="#f0ce91" opacity=".12" />
              </g>
            ))}
          </g>

          {/* Foreground silhouettes give the scene a storybook frame */}
          <path
            d="M0 865 Q150 810 285 875 T570 858 T880 870 T1200 850 T1600 860 V1000 H0Z"
            fill="url(#rr-foreground)"
          />
          <path
            d="M0 938 Q180 884 340 934 T700 922 T1060 942 T1400 910 T1600 940 V1000 H0Z"
            fill="#0a1718"
            opacity=".7"
          />

          {/* Moth fairy: translucent wings, body and tiny halo */}
          <g className={styles.mothFairy} transform="translate(435 330)">
            <circle cx="0" cy="-19" r="28" fill="#e8d9a5" opacity=".08" />
            <path d="M-4 0 Q-51 -55 -46 -8 Q-35 23 -4 12Z"
              fill="#d9d5b5" fillOpacity=".45" stroke="#e8d9bd" strokeOpacity=".55" />
            <path d="M4 0 Q51 -55 46 -8 Q35 23 4 12Z"
              fill="#d9d5b5" fillOpacity=".45" stroke="#e8d9bd" strokeOpacity=".55" />
            <path d="M-4 4 Q-30 28 -18 36 Q-3 29 0 10Z"
              fill="#c8c9ad" fillOpacity=".65" />
            <path d="M4 4 Q30 28 18 36 Q3 29 0 10Z"
              fill="#c8c9ad" fillOpacity=".65" />
            <ellipse cx="0" cy="8" rx="4" ry="14" fill="#f5e5b8" />
            <circle cx="0" cy="-7" r="6" fill="#f5e5b8" />
            <path d="M-2 -12 Q-13 -27 -16 -18 M2 -12 Q13 -27 16 -18"
              fill="none" stroke="#f5e5b8" strokeWidth="1.5" />
          </g>

          {/* Sleepy little spirit */}
          <g className={styles.sleepySpirit} transform="translate(1190 385)">
            <circle cx="0" cy="0" r="45" fill="#dce7d3" opacity=".08" />
            <path
              d="M-25 23 V-4 Q-25 -31 0 -32 Q25 -31 25 -4 V19
                 Q17 13 10 22 Q2 30 -5 22 Q-15 12 -25 23Z"
              fill="#e4e6d1" fillOpacity=".76"
              stroke="#f5f0d6" strokeOpacity=".6" strokeWidth="1.2"
            />
            <ellipse cx="-8" cy="-3" rx="2.2" ry="3" fill="#384943" />
            <ellipse cx="8" cy="-3" rx="2.2" ry="3" fill="#384943" />
            <path d="M-4 6 Q0 9 4 6" fill="none" stroke="#384943" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M-13 -17 Q-8 -22 -3 -18 M5 -18 Q10 -22 14 -16"
              fill="none" stroke="#f9f0d7" strokeWidth="1.5" opacity=".7" />
          </g>

          {/* A small fox-like woodland visitor */}
          <g className={styles.woodlandFriend} transform="translate(1390 815)">
            <ellipse cx="0" cy="0" rx="33" ry="22" fill="#a87550" />
            <path d="M-22 -7 L-31 -36 L-8 -21Z" fill="#a87550" />
            <path d="M5 -15 L22 -37 L27 -8Z" fill="#a87550" />
            <path d="M-28 -30 L-24 -15 L-14 -22Z M12 -28 L20 -15 L23 -27Z"
              fill="#e7c4a0" />
            <ellipse cx="10" cy="4" rx="19" ry="14" fill="#c9956b" />
            <circle cx="-10" cy="-6" r="2.5" fill="#201f1b" />
            <circle cx="5" cy="-6" r="2.5" fill="#201f1b" />
            <path d="M-4 0 L0 3 L4 0" fill="none" stroke="#49362a" strokeWidth="2" />
            <path d="M20 4 Q43 -3 36 18 Q28 29 18 15" fill="#a87550" />
            <path d="M-13 13 L-14 24 M8 15 L9 24" stroke="#a87550" strokeWidth="5" strokeLinecap="round" />
          </g>

          {/* Rainlit pond */}
          <g className={styles.pondLight} opacity=".4">
            <path d="M560 810 Q800 785 1050 815" stroke="#c2c6a0" strokeWidth="2" fill="none" />
            <path d="M610 840 Q800 824 990 842" stroke="#c2c6a0" strokeWidth="1.5" fill="none" opacity=".6" />
            <path d="M680 865 Q800 853 925 866" stroke="#c2c6a0" strokeWidth="1" fill="none" opacity=".4" />
          </g>
        </svg>

        <div className={styles.worldMist} />
        <div className={styles.worldVignette} />

        <div className={styles.fireflyField}>
          {fireflies.map((fly) => (
            <span
              key={fly.id}
              className={styles.firefly}
              style={{
                left: fly.left,
                top: fly.top,
                animationDelay: fly.delay,
                animationDuration: fly.duration,
              }}
            />
          ))}
        </div>

        <div className={styles.paperMoth} aria-hidden="true">
          <span />
          <span />
          <i />
        </div>
      </div>
    </>
  );
}

function RainRoom() {
  const { id } = useParams();
  const audioRef = useRef(null);
  const roomRef = useRef(null);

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
      console.error("Could not restore Rain Room writing:", error);
    } finally {
      setLoaded(true);
    }
  }, [id]);

  useEffect(() => {
    if (!loaded) return undefined;

    const timeout = window.setTimeout(() => {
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
        console.error("Could not save Rain Room writing:", error);
      }
    }, 700);

    return () => window.clearTimeout(timeout);
  }, [id, title, content, loaded]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  function handlePointerMove(event) {
    if (!roomRef.current) return;

    const rect = roomRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    roomRef.current.style.setProperty("--px-far-x", `${x * -8}px`);
    roomRef.current.style.setProperty("--px-far-y", `${y * -6}px`);
    roomRef.current.style.setProperty("--px-mid-x", `${x * -15}px`);
    roomRef.current.style.setProperty("--px-mid-y", `${y * -10}px`);
    roomRef.current.style.setProperty("--px-near-x", `${x * -22}px`);
    roomRef.current.style.setProperty("--px-near-y", `${y * -14}px`);
  }

  function handlePointerLeave() {
    if (!roomRef.current) return;

    roomRef.current.style.setProperty("--px-far-x", "0px");
    roomRef.current.style.setProperty("--px-far-y", "0px");
    roomRef.current.style.setProperty("--px-mid-x", "0px");
    roomRef.current.style.setProperty("--px-mid-y", "0px");
    roomRef.current.style.setProperty("--px-near-x", "0px");
    roomRef.current.style.setProperty("--px-near-y", "0px");
  }

  async function toggleSound() {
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
      console.error("Rain audio could not start:", error);
      setSoundOn(false);
    }
  }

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
                  animationDelay: drop.delay,
                  animationDuration: drop.duration,
                  height: drop.height,
                }}
              />
            ))}
          </div>
        </div>

        <div className={styles.grain} />
        <div className={styles.vignette} />
      </div>

      <RainWorld />

      <header className={styles.header}>
        <Link className={styles.back} to="/sanctuaries">
          <span aria-hidden="true">←</span> Sanctuaries
        </Link>

        <div className={styles.roomName}>
          <span className={styles.roomNumber}>SANCTUARY 01</span>
          <h1>Rain Room</h1>
        </div>

        <button
          className={`${styles.soundButton} ${soundOn ? styles.soundActive : ""}`}
          type="button"
          onClick={toggleSound}
          aria-label={soundOn ? "Turn rain sound off" : "Turn rain sound on"}
          aria-pressed={soundOn}
        >
          <span className={styles.soundIcon} aria-hidden="true">
            {soundOn ? "♫" : "♪"}
          </span>
          <span>{soundOn ? "Rain is falling" : "Listen to the rain"}</span>
        </button>
      </header>

      <section className={styles.writingRoom} aria-label="Rain Room writing desk">
        <div className={styles.deskOrnament} aria-hidden="true">
          <span>✳</span>
          <span />
          <span>✳</span>
        </div>

        <div className={styles.writingHeader}>
          <div>
            <span className={styles.privateLabel}>
              <span className={styles.privateDot} />
              YOUR PRIVATE CORNER
            </span>
            <p className={styles.prompt}>
              Let the rain keep the world away for a little while.
            </p>
          </div>
          <span className={styles.savedLabel}>
            {loaded ? "Saved on this device" : "Opening your journal…"}
          </span>
        </div>

        <div className={styles.titleArea}>
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="A thought caught in the rain…"
            aria-label="Writing title"
            maxLength={180}
          />
          <span className={styles.titleRule} aria-hidden="true" />
        </div>

        <div className={styles.editor}>
          <TiptapEditor content={content} onChange={setContent} />
        </div>

        <footer className={styles.writingFooter}>
          <span className={styles.footerSprig} aria-hidden="true">❧</span>
          <span>Your words are yours. Take your time.</span>
          <span className={styles.footerMark}>WRITER’S COMM</span>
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

export default function Sanctuary() {
  const { id } = useParams();

  if (id === "the-unsent") return <TheUnsent />;
  if (id === "rain-room") return <RainRoom />;
  if (id === "golden-hour") return <GoldenHour />;
  if (id === "the-overgrown") return <TheOvergrown />;
  if (id === "blue-hour") return <BlueHour />;
  if (id === "somewhere-else") return <SomewhereElse />;

  return (
    <main className={styles.notFound}>
      <p>THIS PLACE HAS NOT BEEN FOUND</p>
      <Link to="/sanctuaries">Return to the sanctuaries</Link>
    </main>
  );
}
