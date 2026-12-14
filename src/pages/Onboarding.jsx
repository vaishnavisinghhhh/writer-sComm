import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Onboarding.module.css";

const questions = [
  {
    number: "01",
    category: "THE LITTLE THINGS",
    question: "What's your favourite colour?",
    type: "colors",
    options: [
      { label: "midnight", value: "midnight", color: "#1c1b2e" },
      { label: "rose", value: "rose", color: "#b98991" },
      { label: "sage", value: "sage", color: "#8d9b87" },
      { label: "blue", value: "blue", color: "#7189a8" },
      { label: "cream", value: "cream", color: "#d8cbb5" },
      { label: "something else", value: "other", color: "#8c8176" },
    ],
  },
  {
    number: "02",
    category: "A LITTLE SWEETNESS",
    question: "What's your favourite ice cream flavour?",
    type: "options",
    options: [
      "vanilla",
      "chocolate",
      "strawberry",
      "mint",
      "coffee",
      "pistachio",
      "cookie dough",
      "coconut",
      "something else",
    ],
  },
  {
    number: "03",
    category: "YOUR KIND OF WEATHER",
    question: "If you could choose one forever, what would it be?",
    type: "options",
    options: [
      "warm & sunny",
      "rainy & grey",
      "cold & foggy",
      "quiet nights",
      "autumn air",
    ],
  },
  {
    number: "04",
    category: "THE FEELINGS",
    question: "Which feeling feels most like you?",
    type: "options",
    options: [
      "peace",
      "nostalgia",
      "wonder",
      "longing",
      "comfort",
      "excitement",
      "freedom",
      "being understood",
    ],
  },
  {
    number: "05",
    category: "YOUR PERFECT HOUR",
    question: "When do your best thoughts arrive?",
    type: "options",
    options: [
      "early morning",
      "afternoon",
      "golden hour",
      "midnight",
      "somewhere between 2–4 AM",
      "sunset",
    ],
  },
  {
    number: "06",
    category: "YOUR COMFORT THING",
    question: "What can instantly make a bad day a little softer?",
    type: "options",
    options: [
      "music",
      "books",
      "someone's voice",
      "a long walk",
      "coffee",
      "being alone",
      "talking for hours",
      "writing it out",
    ],
  },
  {
    number: "07",
    category: "THE WORDS YOU KEEP",
    question: "Which word feels beautiful to you?",
    type: "options",
    options: [
      "sonder",
      "hiraeth",
      "serendipity",
      "home",
      "ephemeral",
      "limerence",
      "becoming",
      "something else",
    ],
  },
  {
    number: "08",
    category: "THE WRITER IN YOU",
    question: "What do you come here to write?",
    type: "options",
    options: [
      "poetry",
      "short stories",
      "prose",
      "journaling",
      "letters",
      "random thoughts",
      "everything",
      "I don't know yet",
    ],
  },
];

export default function Onboarding() {
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [direction, setDirection] = useState("next");
  const [customAnswer, setCustomAnswer] = useState("");

  const currentQuestion = questions[currentStep];
  const isLast = currentStep === questions.length - 1;

  const selectAnswer = (answer) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.number]: answer,
    }));

    if (answer !== "something else") {
      setCustomAnswer("");
    }
  };

  const nextStep = () => {
    if (!answers[currentQuestion.number]) return;

    if (isLast) {
      localStorage.setItem(
        "writersCommProfile",
        JSON.stringify(answers)
      );

      navigate("/home");
      return;
    }

    setDirection("next");
    setCurrentStep((prev) => prev + 1);
  };

  const previousStep = () => {
    if (currentStep === 0) return;

    setDirection("previous");
    setCurrentStep((prev) => prev - 1);
  };

  const handleCustomAnswer = (value) => {
    setCustomAnswer(value);

    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.number]: value,
    }));
  };

  const skipQuestion = () => {
    if (isLast) {
      localStorage.setItem(
        "writersCommProfile",
        JSON.stringify(answers)
      );

      navigate("/home");
      return;
    }

    setDirection("next");
    setCurrentStep((prev) => prev + 1);
  };

  return (
    <main className={styles.onboardingPage}>
      <div className={styles.noise} />
      <div className={styles.glowOne} />
      <div className={styles.glowTwo} />

      <div className={styles.backgroundWord}>
        {currentQuestion.number}
      </div>

      <div className={styles.topBar}>
        <button
          type="button"
          className={styles.back}
          onClick={previousStep}
          disabled={currentStep === 0}
        >
          <span>←</span>
          back
        </button>

        <div className={styles.brand}>
          writer's<span>Comm</span>
        </div>

        <button
          type="button"
          className={styles.skip}
          onClick={skipQuestion}
        >
          skip
        </button>
      </div>

      <div className={styles.progress}>
        <span>{currentQuestion.number}</span>

        <div className={styles.progressLine}>
          <div
            className={styles.progressFill}
            style={{
              width: `${((currentStep + 1) / questions.length) * 100}%`,
            }}
          />
        </div>

        <span>08</span>
      </div>

      <section
        className={`${styles.content} ${
          direction === "next"
            ? styles.slideNext
            : styles.slidePrevious
        }`}
        key={currentQuestion.number}
      >
        <div className={styles.questionArea}>
          <p className={styles.category}>
            {currentQuestion.category}
          </p>

          <h1>{currentQuestion.question}</h1>

          <p className={styles.subtext}>
            There are no wrong answers here.
          </p>
        </div>

        <div className={styles.answerArea}>
          {currentQuestion.type === "colors" ? (
            <div className={styles.colorGrid}>
              {currentQuestion.options.map((option) => {
                const selected =
                  answers[currentQuestion.number] === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    className={`${styles.colorOption} ${
                      selected ? styles.selected : ""
                    }`}
                    onClick={() => selectAnswer(option.value)}
                  >
                    <span
                      className={styles.colorCircle}
                      style={{ background: option.color }}
                    />

                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className={styles.optionGrid}>
              {currentQuestion.options.map((option) => {
                const selected =
                  answers[currentQuestion.number] === option;

                return (
                  <button
                    key={option}
                    type="button"
                    className={`${styles.option} ${
                      selected ? styles.selected : ""
                    }`}
                    onClick={() => selectAnswer(option)}
                  >
                    <span>{option}</span>
                    <span className={styles.optionArrow}>↗</span>
                  </button>
                );
              })}
            </div>
          )}

          {answers[currentQuestion.number] === "something else" && (
            <input
              className={styles.customInput}
              type="text"
              placeholder="tell us what it is..."
              value={customAnswer}
              onChange={(e) => handleCustomAnswer(e.target.value)}
              autoFocus
            />
          )}
        </div>
      </section>

      <div className={styles.bottomBar}>
        <div className={styles.stepNote}>
          <span>getting to know you</span>
        </div>

        <button
          type="button"
          className={styles.nextButton}
          onClick={nextStep}
          disabled={!answers[currentQuestion.number]}
        >
          <span>
            {isLast ? "enter the comm" : "that's me"}
          </span>

          <span className={styles.arrow}>↗</span>
        </button>
      </div>
    </main>
  );
}