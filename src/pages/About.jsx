import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import styles from "./About.module.css";

export default function About() {
  const pageRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const revealElements = page.querySelectorAll("[data-reveal]");
    const parallaxElements = page.querySelectorAll("[data-parallax]");

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) {
      revealElements.forEach((element) => {
        element.dataset.visible = "true";
      });

      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.dataset.visible = "true";
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -10% 0px",
      }
    );

    revealElements.forEach((element) => observer.observe(element));

    let frame;

    const updateParallax = () => {
      frame = undefined;

      const viewportHeight = window.innerHeight;

      parallaxElements.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const distanceFromCenter = center - viewportHeight / 2;

        const speed = Number(element.dataset.speed || 0.15);
        const movement = distanceFromCenter * speed;

        element.style.setProperty(
          "--parallax-y",
          `${movement}px`
        );
      });
    };

    const requestParallax = () => {
      if (frame === undefined) {
        frame = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();

    window.addEventListener("scroll", requestParallax, {
      passive: true,
    });

    window.addEventListener("resize", requestParallax);

    return () => {
      observer.disconnect();

      if (frame !== undefined) {
        window.cancelAnimationFrame(frame);
      }

      window.removeEventListener("scroll", requestParallax);
      window.removeEventListener("resize", requestParallax);
    };
  }, []);

  return (
    <main className={styles.aboutPage} ref={pageRef}>
      <div className={styles.noise} />

      <div
        className={`${styles.glowOne} ${styles.parallaxGlow}`}
        data-parallax
        data-speed="0.32"
      />

      <div
        className={`${styles.glowTwo} ${styles.parallaxGlow}`}
        data-parallax
        data-speed="-0.24"
      />

      <div
        className={styles.backgroundOrb}
        data-parallax
        data-speed="0.18"
      />

      <header className={styles.header}>
        <Link to="/" className={styles.brand}>
          writer's<span>Comm</span>
        </Link>

        <Link to="/" className={styles.returnLink}>
          <span>←</span>
          return
        </Link>
      </header>

      <section className={styles.hero}>
        <div
          className={styles.heroAtmosphere}
          data-parallax
          data-speed="-0.18"
        />

        <p
          className={styles.eyebrow}
          data-reveal
        >
          A LITTLE ABOUT THE COMM
        </p>

        <h1
          data-reveal
          data-parallax
          data-speed="0.08"
        >
          Why
          <br />
          <em>we write.</em>
        </h1>

        <div
          className={styles.heroBottom}
          data-reveal
        >
          <span>01 / 04</span>

          <p>
            There are things we carry
            <br />
            simply because we haven't
            <br />
            found anywhere to put them.
          </p>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.ideaSection}`}
        data-reveal
      >
        <div
          className={styles.sectionBackgroundNumber}
          data-parallax
          data-speed="-0.22"
        >
          01
        </div>

        <div className={styles.sectionContent}>
          <p className={styles.sectionLabel}>
            THE IDEA
          </p>

          <h2>
            Not everything
            <br />
            needs to be
            <br />
            <em>published.</em>
          </h2>

          <p className={styles.bodyText}>
            Some words are meant to exist quietly.
            Some stories need to stay unfinished.
            Some thoughts deserve a place before
            they become anything else.
          </p>

          <p className={styles.bodyText}>
            Writer's Comm was made for those words.
            For the sentence you wrote at 3 AM.
            The story you never finished.
            The feeling you couldn't explain.
          </p>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.commSection}`}
        data-reveal
      >
        <div
          className={styles.sectionBackgroundNumber}
          data-parallax
          data-speed="0.24"
        >
          02
        </div>

        <div className={styles.sectionContent}>
          <p className={styles.sectionLabel}>
            WHAT IS THE COMM?
          </p>

          <h2>
            A place for
            <br />
            people who
            <br />
            <em>write.</em>
          </h2>

          <p className={styles.bodyText}>
            You don't have to call yourself a writer.
            You don't need a published book.
            You don't even need to know what you're
            writing yet.
          </p>

          <p className={styles.bodyText}>
            If you've ever opened a blank page because
            there was something inside you that needed
            somewhere to go, you're already part of it.
          </p>
        </div>

        <div
          className={styles.words}
          data-parallax
          data-speed="-0.3"
        >
          <span>poems</span>
          <span>memories</span>
          <span>letters</span>
          <span>stories</span>
          <span>feelings</span>
          <span>fragments</span>
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.spaceSection}`}
        data-reveal
      >
        <div
          className={styles.sectionBackgroundNumber}
          data-parallax
          data-speed="-0.2"
        >
          03
        </div>

        <div className={styles.sectionContent}>
          <p className={styles.sectionLabel}>
            YOUR SPACE
          </p>

          <div
            className={styles.feature}
            data-reveal
          >
            <span>01</span>

            <div>
              <h3>WRITE</h3>

              <p>
                A quiet place for your thoughts,
                stories and unfinished sentences.
              </p>
            </div>
          </div>

          <div
            className={styles.feature}
            data-reveal
          >
            <span>02</span>

            <div>
              <h3>STORIES</h3>

              <p>
                Discover the worlds, memories and
                perspectives written by the Comm.
              </p>
            </div>
          </div>

          <div
            className={styles.feature}
            data-reveal
          >
            <span>03</span>

            <div>
              <h3>SANCTUARIES</h3>

              <p>
                Find little corners of the Comm
                built around moods, ideas and interests.
              </p>
            </div>
          </div>

          <div
            className={styles.feature}
            data-reveal
          >
            <span>04</span>

            <div>
              <h3>MEMORY SHELF</h3>

              <p>
                Keep the lines, fragments and moments
                you never want to lose.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className={styles.manifesto}
        data-reveal
      >
        <div
          className={styles.manifestoAtmosphere}
          data-parallax
          data-speed="0.22"
        />

        <div
          className={styles.manifestoBackgroundNumber}
          data-parallax
          data-speed="0.18"
        >
          04
        </div>

        <p className={styles.manifestoLabel}>
          THE MANIFESTO
        </p>

        <h2
          data-reveal
          data-parallax
          data-speed="0.07"
        >
          Write badly.
          <br />
          Write beautifully.
          <br />
          Write something
          <br />
          <em>nobody will ever read.</em>
        </h2>

        <div
          className={styles.manifestoText}
          data-reveal
        >
          <p>
            Write something you'll read ten years from now.
          </p>

          <p>
            Write because you're happy.
          </p>

          <p>
            Write because you're not.
          </p>

          <p>
            Write because you don't know what else to do
            with the feeling.
          </p>
        </div>

        <div
          className={styles.finalLine}
          data-reveal
        >
          <span>Just write.</span>
        </div>

        <div
          className={styles.enter}
          data-reveal
        >
          <p>welcome to</p>

          <Link to="/login">
            writer's<span>Comm</span>
            <b>↗</b>
          </Link>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>words / memories / stories</span>
        <span>© writer'sComm</span>
      </footer>
    </main>
  );
}