
import { Link } from "react-router-dom";
import styles from "./Sanctuaries.module.css";

const sanctuaries = [
  {
    id: "rain-room",
    number: "01",
    title: "Rain Room",
    description:
      "A quiet room. Rain against the windows. A place for everything you cannot say aloud.",
    atmosphere: "RAIN · CANDLELIGHT · SOLITUDE",
    theme: "rain",
  },
  {
    id: "golden-hour",
    number: "02",
    title: "Golden Hour.",
    description:
      "For the moments you wish you could live twice. A place to keep the warmth of days that never really left you.",
    atmosphere: "SUNLIGHT · NOSTALGIA · SOFT MEMORIES",
    theme: "golden",
  },
  {
    id: "the-overgrown",
    number: "03",
    title: "The Overgrown.",
    description:
      "For the parts of yourself left untended, and the things still finding their way back to life.",
    atmosphere: "WILD GROWTH · OLD ROOTS · BECOMING",
    theme: "overgrown",
  },
  {
    id: "blue-hour",
    number: "04",
    title: "Blue Hour.",
    description:
      "For the feelings without names, the things you carry quietly, and the thoughts that arrive with the tide.",
    atmosphere: "OCEAN · LONGING · THE UNNAMED",
    theme: "blue",
  },
  {
    id: "the-unsent",
    number: "05",
    title: "The Unsent.",
    description:
      "For the words that never found their way to the person they belonged to. Write them here, without needing to send them.",
    atmosphere: "OLD LETTERS · LONGING · THINGS LEFT UNSAID",
    theme: "unsent",
  },
  {
    id: "somewhere-else",
    number: "06",
    title: "Somewhere Else.",
    description:
      "For the worlds you make when this one feels too small, and the impossible things that have somewhere to live in your imagination.",
    atmosphere: "DREAMS · OTHER WORLDS · IMPOSSIBLE THINGS",
    theme: "somewhere",
  },
];

export default function Sanctuaries() {
  return (
    <main className={styles.page}>
      <section className={styles.intro}>
        <span className={styles.eyebrow}>
          WRITER'S COMM / PRIVATE WORLDS
        </span>

        <h1>
          Sanctuaries<span>.</span>
        </h1>

        <p>
          Not every thought belongs in the noise of the
          outside world. Find a place to sit with yours.
        </p>

        <div className={styles.divider} />
      </section>

      <section className={styles.collection}>
        <div className={styles.sectionHeading}>
          <span>YOUR SPACES</span>
          <span>
            01 — {String(sanctuaries.length).padStart(2, "0")}
          </span>
        </div>

        <div className={styles.grid}>
          {sanctuaries.map((sanctuary) => (
            <Link
              key={sanctuary.id}
              to={`/sanctuaries/${sanctuary.id}`}
              className={styles.card}
            >
              <div
                className={`${styles.cardScene} ${
                  sanctuary.theme === "unsent"
                    ? styles.unsentScene
                    : sanctuary.theme === "golden"
                    ? styles.goldenScene
                    : sanctuary.theme === "overgrown"
                    ? styles.overgrownScene
                    : sanctuary.theme === "blue"
                    ? styles.blueScene
                    : sanctuary.theme === "somewhere"
                    ? styles.somewhereScene
                    : ""
                }`}
              >
                {sanctuary.theme === "rain" ? (
                  <>
                    <div className={styles.moon} />

                    <div className={styles.sceneWindow}>
                      <div className={styles.sceneRain} />
                      <div className={styles.sceneRain} />
                      <div className={styles.sceneRain} />
                    </div>

                    <div className={styles.sceneFloor} />
                  </>
                ) : sanctuary.theme === "golden" ? (
                  <div className={styles.goldenSceneContent}>
                    <div className={styles.goldenSun} />
                    <div className={styles.goldenHorizon} />
                    <div className={styles.goldenReflection} />

                    <span className={styles.goldenCaption}>
                      THE HOURS WE KEEP
                    </span>
                  </div>
                ) : sanctuary.theme === "overgrown" ? (
                  <div className={styles.overgrownSceneContent}>
                    <div className={styles.overgrownGlow} />

                    <div
                      className={`${styles.overgrownStem} ${styles.overgrownStemOne}`}
                    />

                    <div
                      className={`${styles.overgrownStem} ${styles.overgrownStemTwo}`}
                    />

                    <div
                      className={`${styles.overgrownStem} ${styles.overgrownStemThree}`}
                    />

                    <span className={styles.overgrownCaption}>
                      STILL BECOMING
                    </span>
                  </div>
                ) : sanctuary.theme === "blue" ? (
                  <div className={styles.blueSceneContent}>
                    <div className={styles.blueMoonGlow} />
                    <div className={styles.blueMoon} />
                    <div className={styles.blueHorizon} />
                    <div className={styles.blueOcean} />
                    <div className={styles.blueReflection} />

                    <div
                      className={`${styles.blueWave} ${styles.blueWaveOne}`}
                    />

                    <div
                      className={`${styles.blueWave} ${styles.blueWaveTwo}`}
                    />

                    <span className={styles.blueCaption}>
                      BETWEEN TIDES
                    </span>
                  </div>
                ) : sanctuary.theme === "somewhere" ? (
                  <div className={styles.somewhereSceneContent}>
                    <div className={styles.somewhereGlow} />
                    <div className={styles.somewhereMoon} />

                    <div className={styles.somewhereStarOne} />
                    <div className={styles.somewhereStarTwo} />
                    <div className={styles.somewhereStarThree} />
                    <div className={styles.somewhereStarFour} />

                    <div className={styles.somewhereMistOne} />
                    <div className={styles.somewhereMistTwo} />

                    <div className={styles.somewhereIslandBack}>
                      <span />
                      <span />
                      <span />
                    </div>

                    <div className={styles.somewhereIslandFront}>
                      <span />
                      <span />
                      <span />
                    </div>

                    <p className={styles.somewhereCaption}>
                      SOMEWHERE BEYOND THE POSSIBLE
                    </p>
                  </div>
                ) : (
                  <div className={styles.letterScene}>
                    <div className={styles.letterGlow} />

                    <div className={styles.letterPaper}>
                      <span className={styles.letterMonogram}>
                        W.
                      </span>

                      <span className={styles.letterLine} />
                      <span className={styles.letterLine} />
                      <span className={styles.letterLine} />
                      <span className={styles.letterLineShort} />

                      <span className={styles.letterSeal}>✳</span>
                    </div>

                    <span className={styles.letterCaption}>
                      NEVER SENT
                    </span>
                  </div>
                )}

                <span className={styles.cardNumber}>
                  {sanctuary.number}
                </span>

                <span className={styles.openMark}>↗</span>
              </div>

              <div className={styles.cardInfo}>
                <span className={styles.atmosphere}>
                  {sanctuary.atmosphere}
                </span>

                <h2>{sanctuary.title}</h2>

                <p>{sanctuary.description}</p>

                <span className={styles.enter}>
                  Enter this space <span>→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <span>WRITER'S COMM</span>
        <span>A WORLD OF YOUR OWN.</span>
      </footer>
    </main>
  );
}
