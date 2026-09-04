import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Home.module.css";

const profileLabels = {
  "01": {
    midnight: "midnight",
    rose: "rose",
    sage: "sage",
    blue: "blue",
    cream: "cream",
    other: "your colour",
  },
  "03": {
    "warm & sunny": "warm days",
    "rainy & grey": "rainy afternoons",
    "cold & foggy": "quiet foggy mornings",
    "quiet nights": "quiet nights",
    "autumn air": "autumn air",
  },
};

export default function Home() {
  const [profile, setProfile] = useState({});

  useEffect(() => {
    const savedProfile = localStorage.getItem("writersCommProfile");

    if (savedProfile) {
      try {
        setProfile(JSON.parse(savedProfile));
      } catch {
        setProfile({});
      }
    }
  }, []);

  const favouriteColour =
    profileLabels["01"]?.[profile["01"]] || "your favourite colour";

  const favouriteWeather =
    profileLabels["03"]?.[profile["03"]] || "your favourite weather";

  const favouriteFeeling = profile["04"] || "being understood";

  return (
    <main className={styles.homePage}>
      <div className={styles.noise} />
      <div className={styles.glowOne} />
      <div className={styles.glowTwo} />

      <div className={styles.backgroundWord}>HOME</div>

      <nav className={styles.navbar}>
        <Link to="/" className={styles.brand}>
          writer's<span>Comm</span>
        </Link>

        <div className={styles.navLinks}>
          <Link to="/home" className={styles.active}>
            home
          </Link>

          <Link to="/stories">stories</Link>

          <Link to="/sanctuaries">sanctuaries</Link>

          <Link to="/memory">memory shelf</Link>
        </div>

        <div className={styles.profileMark}>
          <span />
          <span>your room</span>
        </div>
      </nav>

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>WELCOME BACK TO THE COMM</p>

          <h1>
            A little space
            <br />
            <em>for everything</em>
            <br />
            you haven't said.
          </h1>

          <p className={styles.description}>
            Your thoughts don't need to make sense yet.
            <br />
            They just need somewhere to exist.
          </p>

          <Link to="/write" className={styles.beginButton}>
            <span>begin writing</span>
            <span className={styles.buttonArrow}>↗</span>
          </Link>
        </div>

        <div className={styles.heroAside}>
          <div className={styles.quoteMark}>“</div>

          <p>
            There is no such thing
            <br />
            as a thought too small
            <br />
            to be written down.
          </p>

          <span className={styles.quoteLine} />
        </div>
      </section>

      <section className={styles.personalSection}>
        <div className={styles.sectionHeading}>
          <span>01</span>

          <p>YOUR LITTLE CORNER</p>

          <span>ABOUT YOU</span>
        </div>

        <div className={styles.personalGrid}>
          <article className={styles.personalCard}>
            <span className={styles.cardNumber}>01</span>

            <p className={styles.cardLabel}>YOUR COLOUR</p>

            <h2>{favouriteColour}</h2>

            <p className={styles.cardDescription}>
              the shade you chose when nobody was asking you
              to choose correctly.
            </p>
          </article>

          <article className={styles.personalCard}>
            <span className={styles.cardNumber}>02</span>

            <p className={styles.cardLabel}>YOUR FEELING</p>

            <h2>{favouriteFeeling}</h2>

            <p className={styles.cardDescription}>
              perhaps that's what you're always trying to put
              into words.
            </p>
          </article>

          <article className={styles.personalCard}>
            <span className={styles.cardNumber}>03</span>

            <p className={styles.cardLabel}>YOUR WEATHER</p>

            <h2>{favouriteWeather}</h2>

            <p className={styles.cardDescription}>
              the kind of atmosphere your mind seems to
              understand.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.workspace}>
        <div className={styles.workspaceIntro}>
          <p className={styles.eyebrow}>YOUR SPACE</p>

          <h2>
            Pick up
            <br />
            where you
            <br />
            <em>left off.</em>
          </h2>
        </div>

        <div className={styles.workspaceCards}>
          <Link to="/write" className={styles.workspaceCard}>
            <div>
              <span>01 / CREATE</span>

              <h3>begin something</h3>

              <p>
                A blank page isn't empty.
                <br />
                It's waiting.
              </p>
            </div>

            <span className={styles.cardArrow}>↗</span>
          </Link>

          <Link to="/stories" className={styles.workspaceCard}>
            <div>
              <span>02 / EXPLORE</span>

              <h3>read stories</h3>

              <p>
                Wander through words
                <br />
                left behind by others.
              </p>
            </div>

            <span className={styles.cardArrow}>↗</span>
          </Link>

          <Link to="/memory" className={styles.workspaceCard}>
            <div>
              <span>03 / REMEMBER</span>

              <h3>memory shelf</h3>

              <p>
                Keep the fragments
                <br />
                worth returning to.
              </p>
            </div>

            <span className={styles.cardArrow}>↗</span>
          </Link>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>words / memories / stories</span>

        <span>
          made somewhere between thought & feeling
        </span>

        <span>© writer'sComm</span>
      </footer>
    </main>
  );
}