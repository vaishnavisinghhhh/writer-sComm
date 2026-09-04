import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./Login.module.css";

export default function Login() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("signin");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = form.email.trim().toLowerCase();

    const users =
      JSON.parse(localStorage.getItem("writersCommUsers")) || {};

    if (mode === "signup") {
      if (form.password !== form.confirmPassword) {
        alert("Passwords do not match.");
        return;
      }

      if (users[email]) {
        alert("An account with this email already exists. Please sign in.");
        setMode("signin");
        return;
      }

      users[email] = {
        name: form.name.trim(),
        email,
        password: form.password,
        onboarded: false,
      };

      localStorage.setItem(
        "writersCommUsers",
        JSON.stringify(users)
      );

      localStorage.setItem(
        "writersCommCurrentUser",
        email
      );

      navigate("/onboarding");
      return;
    }

    const existingUser = users[email];

    if (!existingUser) {
      users[email] = {
        name: "",
        email,
        password: form.password,
        onboarded: false,
      };

      localStorage.setItem(
        "writersCommUsers",
        JSON.stringify(users)
      );

      localStorage.setItem(
        "writersCommCurrentUser",
        email
      );

      navigate("/onboarding");
      return;
    }

    if (existingUser.password !== form.password) {
      alert("Incorrect password.");
      return;
    }

    localStorage.setItem(
      "writersCommCurrentUser",
      email
    );

    if (existingUser.onboarded) {
      navigate("/home");
    } else {
      navigate("/onboarding");
    }
  };

  return (
    <main
      className={`${styles.loginPage} ${
        mode === "signup"
          ? styles.signupMode
          : styles.signinMode
      }`}
    >
      <div className={styles.noise} />
      <div className={styles.glowOne} />
      <div className={styles.glowTwo} />

      <div className={styles.backgroundWord}>
        WRITE
      </div>

      <Link to="/" className={styles.brand}>
        writer's<span>Comm</span>
      </Link>

      <Link to="/" className={styles.back}>
        <span>←</span>
        return
      </Link>

      <section className={styles.content}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>
            {mode === "signin"
              ? "THE WRITER'S ROOM"
              : "A PLACE FOR WORDS"}
          </p>

          <h1>
            {mode === "signin" ? (
              <>
                Come back
                <br />
                <em>to your words.</em>
              </>
            ) : (
              <>
                Make room
                <br />
                <em>for your words.</em>
              </>
            )}
          </h1>

          <p className={styles.description}>
            {mode === "signin" ? (
              <>
                Your unfinished thoughts are still here.
                <br />
                Waiting very patiently for you.
              </>
            ) : (
              <>
                Your stories deserve somewhere
                <br />
                beautiful to become real.
              </>
            )}
          </p>
        </div>

        <div className={styles.formWrapper}>
          <div className={styles.formTop}>
            <span>
              {mode === "signin" ? "01" : "02"}
            </span>

            <span>
              {mode === "signin"
                ? "ENTER THE COMM"
                : "JOIN THE COMM"}
            </span>
          </div>

          <div className={styles.modeSwitch}>
            <button
              type="button"
              className={`${styles.modeButton} ${
                mode === "signin"
                  ? styles.active
                  : ""
              }`}
              onClick={() => setMode("signin")}
            >
              sign in
            </button>

            <button
              type="button"
              className={`${styles.modeButton} ${
                mode === "signup"
                  ? styles.active
                  : ""
              }`}
              onClick={() => setMode("signup")}
            >
              sign up
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className={styles.form}
          >
            {mode === "signup" && (
              <div className={styles.field}>
                <label htmlFor="name">
                  your name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="what should we call you?"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>
            )}

            <div className={styles.field}>
              <label htmlFor="email">
                your email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@somewhere.com"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className={styles.field}>
              <div className={styles.passwordLabel}>
                <label htmlFor="password">
                  your password
                </label>

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      (prev) => !prev
                    )
                  }
                  className={styles.showButton}
                >
                  {showPassword ? "hide" : "show"}
                </button>
              </div>

              <input
                id="password"
                name="password"
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="••••••••••••"
                value={form.password}
                onChange={handleChange}
                autoComplete={
                  mode === "signup"
                    ? "new-password"
                    : "current-password"
                }
                required
              />
            </div>

            {mode === "signup" && (
              <div className={styles.field}>
                <div className={styles.passwordLabel}>
                  <label htmlFor="confirmPassword">
                    confirm your password
                  </label>

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(
                        (prev) => !prev
                      )
                    }
                    className={styles.showButton}
                  >
                    {showConfirmPassword
                      ? "hide"
                      : "show"}
                  </button>
                </div>

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="••••••••••••"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />
              </div>
            )}

            {mode === "signin" && (
              <div className={styles.formMeta}>
                <label className={styles.remember}>
                  <input type="checkbox" />
                  <span>remember me</span>
                </label>

                <button
                  type="button"
                  className={styles.forgot}
                  onClick={() =>
                    alert(
                      "Password recovery coming soon."
                    )
                  }
                >
                  forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              className={styles.submit}
            >
              <span>
                {mode === "signin"
                  ? "enter the comm"
                  : "begin writing"}
              </span>

              <span className={styles.arrow}>
                ↗
              </span>
            </button>
          </form>

          <div className={styles.newHere}>
            <span className={styles.newHereLabel}>
              {mode === "signin"
                ? "NEW HERE?"
                : "ALREADY HERE?"}
            </span>

            <p>
              {mode === "signin" ? (
                <>
                  You have stories in you.
                  <br />
                  Give them somewhere to live.
                </>
              ) : (
                <>
                  Already have a place for your
                  words?
                  <br />
                  Come back inside.
                </>
              )}
            </p>

            <button
              type="button"
              className={styles.beginWriting}
              onClick={() =>
                setMode(
                  mode === "signin"
                    ? "signup"
                    : "signin"
                )
              }
            >
              <span>
                {mode === "signin"
                  ? "create your space"
                  : "enter the comm"}
              </span>

              <span className={styles.beginArrow}>
                ↗
              </span>
            </button>
          </div>
        </div>
      </section>

      <div className={styles.footerNote}>
        <span>
          words / memories / stories
        </span>

        <span>
          © writer'sComm
        </span>
      </div>
    </main>
  );
}