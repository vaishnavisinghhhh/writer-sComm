import { useEffect, useRef } from "react";
import Navigation from "../components/shared/Navigation";
import Footer from "../components/shared/Footer";
import Button from "../components/ui/Button";
import styles from "./Landing.module.css";

export default function Landing() {
  const landingRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    const landing = landingRef.current;
    const hero = heroRef.current;

    if (!landing) return;

    const revealTargets =
      landing.querySelectorAll("[data-reveal]");

    revealTargets.forEach((target) => {
      target.setAttribute("data-hidden", "true");
    });

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotionQuery.matches) {
      revealTargets.forEach((target) => {
        target.setAttribute("data-hidden", "false");
      });
      return;
    }

    let observer;

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.setAttribute(
                "data-hidden",
                "false"
              );
            }
          });
        },
        {
          threshold: 0.08,
          rootMargin: "0px 0px -5% 0px",
        }
      );

      revealTargets.forEach((target) => {
        observer.observe(target);
      });
    } else {
      revealTargets.forEach((target) => {
        target.setAttribute("data-hidden", "false");
      });
    }

    let animationFrame;

    const updateScrollMotion = () => {
      animationFrame = undefined;

      if (!hero) return;

      const heroTop =
        hero.getBoundingClientRect().top;

      const heroHeight =
        hero.offsetHeight || window.innerHeight;

      const progress = Math.min(
        Math.max(-heroTop / heroHeight, 0),
        1
      );

      const easedProgress =
        progress * progress * (3 - 2 * progress);

      hero.style.setProperty(
        "--hero-heading-y",
        `${easedProgress * -76}px`
      );

      hero.style.setProperty(
        "--hero-heading-scale",
        `${1 - easedProgress * 0.065}`
      );

      hero.style.setProperty(
        "--hero-heading-opacity",
        `${1 - easedProgress * 0.68}`
      );

      hero.style.setProperty(
        "--hero-heading-blur",
        `${easedProgress * 1.25}px`
      );

      hero.style.setProperty(
        "--hero-subhead-y",
        `${easedProgress * -50}px`
      );

      hero.style.setProperty(
        "--hero-subhead-opacity",
        `${1 - easedProgress * 0.52}`
      );

      hero.style.setProperty(
        "--hero-actions-y",
        `${easedProgress * -28}px`
      );

      hero.style.setProperty(
        "--hero-actions-opacity",
        `${1 - easedProgress * 0.28}`
      );

      hero.style.setProperty(
        "--hero-visual-shift",
        `${easedProgress * -42}px`
      );

      hero.style.setProperty(
        "--hero-visual-scale",
        `${1 - easedProgress * 0.045}`
      );

      hero.style.setProperty(
        "--hero-visual-rotate",
        `${easedProgress * 1.2}deg`
      );

      hero.style.setProperty(
        "--atmosphere-far-x",
        `${easedProgress * 34}px`
      );

      hero.style.setProperty(
        "--atmosphere-far-y",
        `${easedProgress * -82}px`
      );

      hero.style.setProperty(
        "--atmosphere-far-tilt",
        `${easedProgress * 1.3}deg`
      );

      hero.style.setProperty(
        "--atmosphere-near-x",
        `${easedProgress * -22}px`
      );

      hero.style.setProperty(
        "--atmosphere-near-y",
        `${easedProgress * -48}px`
      );

      hero.style.setProperty(
        "--atmosphere-near-tilt",
        `${easedProgress * -1.1}deg`
      );

      const viewportCenter =
        window.innerHeight / 2;

      revealTargets.forEach((target) => {
        const bounds =
          target.getBoundingClientRect();

        const targetCenter =
          bounds.top + bounds.height / 2;

        const relativePosition = Math.max(
          -1,
          Math.min(
            1,
            (viewportCenter - targetCenter) /
              (viewportCenter +
                bounds.height / 2)
          )
        );

        const proximity =
          1 - Math.abs(relativePosition);

        target.style.setProperty(
          "--scene-shift",
          `${relativePosition * 34}px`
        );

        target.style.setProperty(
          "--scene-shift-soft",
          `${relativePosition * 16}px`
        );

        target.style.setProperty(
          "--scene-shift-reverse",
          `${relativePosition * -24}px`
        );

        target.style.setProperty(
          "--scene-scale",
          `${1 + proximity * 0.018}`
        );
      });
    };

    const requestScrollMotionUpdate = () => {
      if (animationFrame === undefined) {
        animationFrame =
          window.requestAnimationFrame(
            updateScrollMotion
          );
      }
    };

    updateScrollMotion();

    window.addEventListener(
      "scroll",
      requestScrollMotionUpdate,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      requestScrollMotionUpdate
    );

    return () => {
      observer?.disconnect();

      if (animationFrame !== undefined) {
        window.cancelAnimationFrame(
          animationFrame
        );
      }

      window.removeEventListener(
        "scroll",
        requestScrollMotionUpdate
      );

      window.removeEventListener(
        "resize",
        requestScrollMotionUpdate
      );
    };
  }, []);

  return (
    <div
      className={styles.container}
      ref={landingRef}
    >
      <Navigation />

      <main>
        <section
          className={styles.hero}
          ref={heroRef}
        >
          <div className={styles.heroContent}>
            <h1 className={styles.headline}>
              We don't read and write
              <br />
              poetry because it's cute.
              <br />
              We read and write poetry
              <br />
              because we are members
              <br />
              of the human race.
            </h1>

            <p className={styles.subhead}>
              A private creative space to write,
              collect stories, discover environments,
              and preserve meaningful moments.
            </p>

            <div className={styles.heroActions}>
              <Button
                to="#explore"
                variant="primary"
              >
                Explore the world
              </Button>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.paperStack}>
              <div className={styles.paper1}></div>

              <div className={styles.paper2}></div>

              <div className={styles.paper3}>
                <div className={styles.paperText}>
                  Chapter I.
                </div>
              </div>
            </div>

            <div className={styles.glow}></div>
          </div>
        </section>

        <section
          id="explore"
          className={styles.statement}
          data-reveal="rise"
        >
          <h2 className={styles.statementText}>
            Not another place to post.
            <br />

            <span className={styles.italic}>
              A place to create.
            </span>
          </h2>

          <p className={styles.statementSub}>
            Writer's Comm is designed to be your
            personal literary universe. It removes
            the noise of traditional platforms and
            gives you a dedicated sanctuary to focus
            purely on your craft.
          </p>
        </section>

        <section
          className={styles.experience}
          data-reveal="cards"
        >
          <div className={styles.experienceGrid}>
            <div className={styles.experienceCard}>
              <span className={styles.cardNumber}>
                01
              </span>

              <h3>Write</h3>

              <p>
                A space to put thoughts, poems,
                stories, and fragments into words
                without distraction.
              </p>
            </div>

            <div className={styles.experienceCard}>
              <span className={styles.cardNumber}>
                02
              </span>

              <h3>Sanctuaries</h3>

              <p>
                Atmospheric environments designed
                to help you enter a particular
                creative state.
              </p>
            </div>

            <div className={styles.experienceCard}>
              <span className={styles.cardNumber}>
                03
              </span>

              <h3>Stories</h3>

              <p>
                A personal literary archive for
                works in progress and completed
                pieces.
              </p>
            </div>

            <div className={styles.experienceCard}>
              <span className={styles.cardNumber}>
                04
              </span>

              <h3>Memory Shelf</h3>

              <p>
                A visual collection of meaningful
                writing moments, milestones, and
                memories.
              </p>
            </div>
          </div>
        </section>

        <section
          className={styles.sanctuaryPreview}
          data-reveal="scale"
        >
          <div className={styles.sanctuaryPanel}>
            <div className={styles.rainOverlay}></div>

            <div className={styles.sanctuaryContent}>
              <span className={styles.sanctuaryLabel}>
                Environment Preview
              </span>

              <h2 className={styles.sanctuaryName}>
                Rain Room
              </h2>

              <p className={styles.sanctuaryQuote}>
                "Some words arrive only when the
                world gets quiet."
              </p>

              <Button
                to="/sanctuaries/rain-room"
                variant="secondary"
                className={styles.sanctuaryBtn}
              >
                Enter Rain Room
              </Button>
            </div>
          </div>
        </section>

        <section
          className={styles.persona}
          data-reveal="split"
        >
          <div className={styles.personaContent}>
            <h2>
              Your writing has a voice.
              <br />
              So should your space.
            </h2>

            <p>
              Writer's Comm learns about your
              creative identity based on how you
              write and what you create, evolving
              into a workspace that feels deeply
              personal.
            </p>
          </div>

          <div className={styles.personaVisual}>
            <div
              className={styles.personaAbstract}
            ></div>
          </div>
        </section>

        <section
          className={styles.finalCta}
          data-reveal="rise"
        >
          <h2>
            Your next story is waiting.
          </h2>

          <p>
            Come write it somewhere that feels
            like yours.
          </p>

          <Button
            to="/signup"
            variant="primary"
          >
            Begin Writing
          </Button>
        </section>
      </main>

      <Footer />
    </div>
  );
}