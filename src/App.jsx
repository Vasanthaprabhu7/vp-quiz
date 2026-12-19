import { useMemo, useState } from "react";
import { questions } from "./questions";
import { expandedQuestions } from "./expandedQuestions";

const expandedCategories = new Set(expandedQuestions.map((item) => item.category));
const mainQuestionBank = [
  ...questions.filter((item) => !expandedCategories.has(item.category)),
  ...expandedQuestions,
];

const icons = {
  GENERAL: "◎",
  SCIENCE: "⚗",
  GEOGRAPHY: "⌖",
  HISTORY: "♜",
  WORLD: "◉",
  INDIA: "⌂",
  MATHEMATICS: "∑",
  "SOCIAL STUDIES": "♟",
  ECONOMICS: "₹",
  COMPUTER: "⌘",
  TECHNOLOGY: "⌁",
  SPORTS: "◆",
  LITERATURE: "Aa",
  ARTS: "✦",
  FOOD: "●",
};

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] =
      [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

function getStored(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [screen, setScreen] = useState("dashboard");
  const [selectedTopic, setSelectedTopic] = useState("ALL");
  const [pool, setPool] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [completedTopics, setCompletedTopics] = useState(() =>
    getStored("quizCompletedTopics", {}),
  );
  const [dailyTasks, setDailyTasks] = useState(() =>
    getStored("quizDailyTasks", [true, true, false, false]),
  );

  const categories = useMemo(() => {
    const counts = {};
    mainQuestionBank.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, []);

  const activeQuestion = pool[questionIndex];
  const completedCount = Object.keys(completedTopics).length;
  const overallProgress = Math.round((completedCount / categories.length) * 100);

  function startTopic(topic = "ALL") {
    const filtered =
      topic === "ALL"
        ? [...mainQuestionBank]
        : mainQuestionBank.filter((item) => item.category === topic);
    setSelectedTopic(topic);
    setPool(shuffle(filtered));
    setQuestionIndex(0);
    setScore(0);
    setAnsweredCount(0);
    setSelectedIndex(null);
    setScreen("quiz");
  }

  function selectAnswer(index) {
    if (selectedIndex !== null) return;
    setSelectedIndex(index);
    setAnsweredCount((count) => count + 1);
    if (index === activeQuestion.correct) {
      setScore((current) => current + 1);
    }
  }

  function nextQuestion() {
    if (selectedIndex === null) return;
    if (questionIndex + 1 >= pool.length) {
      const accuracy =
        answeredCount + 1
          ? score + (selectedIndex === activeQuestion.correct ? 1 : 0)
          : 0;
      const finalCount = answeredCount + 1;
      const finalAccuracy = Math.round((accuracy / finalCount) * 100);
      if (selectedTopic !== "ALL") {
        const next = {
          ...completedTopics,
          [selectedTopic]: {
            accuracy: finalAccuracy,
            completedAt: new Date().toISOString(),
          },
        };
        setCompletedTopics(next);
        localStorage.setItem("quizCompletedTopics", JSON.stringify(next));
      }
      setScreen("result");
      return;
    }
    setQuestionIndex((index) => index + 1);
    setSelectedIndex(null);
  }

  function quitQuiz() {
    setScreen("dashboard");
  }

  function restartTopic() {
    startTopic(selectedTopic);
  }

  function toggleTask(index) {
    const next = dailyTasks.map((done, taskIndex) =>
      taskIndex === index ? !done : done,
    );
    setDailyTasks(next);
    localStorage.setItem("quizDailyTasks", JSON.stringify(next));
  }

  function navItem(name, label) {
    return (
      <button
        type="button"
        className={`nav-item ${screen === name ? "active" : ""}`}
        onClick={() => setScreen(name)}
      >
        <span className="nav-icon" aria-hidden="true">
          {name === "dashboard" ? "▦" : name === "topics" ? "◫" : "✓"}
        </span>
        <span>{label}</span>
      </button>
    );
  }

  const resultPercentage = answeredCount
    ? Math.round((score / answeredCount) * 100)
    : 0;

  return (
    <main className="app">
      <aside className="sidebar">
        <button
          type="button"
          className="app-brand"
          onClick={() => setScreen("dashboard")}
          aria-label="VP QUIZ home"
        >
          <span className="brand-mark">VP</span>
          <span>VP <span>QUIZ</span></span>
        </button>

        <nav className="main-nav" aria-label="Main navigation">
          {navItem("dashboard", "Dashboard")}
          {navItem("topics", "Practice topics")}
          {navItem("progress", "My progress")}
        </nav>

        <button className="streak-card" type="button" onClick={() => setScreen("progress")}>
          <span className="streak-icon">◎</span>
          <span>
            <strong>3 day streak</strong>
            <small>Keep learning</small>
          </span>
        </button>
      </aside>

      <div className="content">
        <header className="topbar">
          <div>
            <span className="welcome">Welcome back</span>
            <strong>{screen === "dashboard" ? "Your learning dashboard" : screen === "topics" ? "Choose a topic" : screen === "quiz" ? "Topic practice" : screen === "result" ? "Session complete" : "My progress"}</strong>
          </div>
          <div className="topbar-actions">
            <button className="icon-button" type="button" aria-label="Notifications">♢</button>
            <button className="profile" type="button" aria-label="Profile">
              <span>AS</span>
            </button>
          </div>
        </header>

        {screen === "dashboard" && (
          <section className="dashboard">
            <div className="hero-grid">
              <article className="hero-card">
                <div>
                  <span className="hero-kicker">TODAY'S CHALLENGE</span>
                  <h1>Ready to sharpen<br />your knowledge?</h1>
                  <p>Complete one mixed quiz and keep your learning streak alive.</p>
                  <button type="button" className="primary-button" onClick={() => startTopic("ALL")}>
                    Start quiz <span>→</span>
                  </button>
                </div>
                <div className="hero-art" aria-hidden="true">
                  <span className="hero-ring ring-one" />
                  <span className="hero-ring ring-two" />
                  <span className="hero-bulb">?</span>
                </div>
              </article>

              <aside className="stats-card">
                <div className="progress-heading">
                  <div>
                    <span>Overall progress</span>
                    <strong>{overallProgress}%</strong>
                  </div>
                  <span className="progress-donut" style={{ "--progress": `${overallProgress * 3.6}deg` }}>
                    {completedCount}/{categories.length}
                  </span>
                </div>
                <div className="mini-stats">
                  <div><strong>{completedCount}</strong><span>Topics done</span></div>
                  <div><strong>3</strong><span>Day streak</span></div>
                  <div><strong>{mainQuestionBank.length}</strong><span>Questions</span></div>
                </div>
              </aside>
            </div>

            <div className="section-heading">
              <div>
                <span>LEARN & PRACTICE</span>
                <h2>Popular topics</h2>
              </div>
              <button type="button" onClick={() => setScreen("topics")}>View all topics →</button>
            </div>

            <div className="topic-grid">
              {categories.slice(0, 6).map(([topic, count], index) => (
                <button
                  type="button"
                  className="topic-card"
                  key={topic}
                  onClick={() => startTopic(topic)}
                >
                  <span className={`topic-icon tone-${index % 4}`}>{icons[topic] || "•"}</span>
                  <span className="topic-copy">
                    <strong>{topic}</strong>
                    <small>{count} questions</small>
                  </span>
                  {completedTopics[topic] ? (
                    <span className="topic-check">✓</span>
                  ) : (
                    <span className="topic-arrow">→</span>
                  )}
                </button>
              ))}
            </div>

            <article className="tasks-card">
              <div className="tasks-heading">
                <div>
                  <span>TODAY'S TASKS</span>
                  <h2>Stay on track</h2>
                </div>
                <strong>{dailyTasks.filter(Boolean).length} / 4</strong>
              </div>
              <div className="task-list">
                {[
                  ["Complete a daily quiz", "10 min"],
                  ["Practice one weak topic", "15 min"],
                  ["Answer 20 questions", "20 min"],
                  ["Review incorrect answers", "5 min"],
                ].map(([label, time], index) => (
                  <button
                    type="button"
                    className={`task ${dailyTasks[index] ? "done" : ""}`}
                    key={label}
                    onClick={() => toggleTask(index)}
                  >
                    <span className="task-check">{dailyTasks[index] ? "✓" : ""}</span>
                    <span><strong>{label}</strong><small>{time}</small></span>
                  </button>
                ))}
              </div>
            </article>
          </section>
        )}

        {screen === "topics" && (
          <section className="topics-page">
            <div className="page-heading">
              <div><span>PRACTICE LIBRARY</span><h1>Explore topics</h1></div>
              <button type="button" className="primary-button" onClick={() => startTopic("ALL")}>Mixed quiz →</button>
            </div>
            <div className="topic-library">
              {categories.map(([topic, count], index) => (
                <button type="button" className="library-card" key={topic} onClick={() => startTopic(topic)}>
                  <span className={`topic-icon tone-${index % 4}`}>{icons[topic] || "•"}</span>
                  <div><strong>{topic}</strong><small>{count} questions</small></div>
                  {completedTopics[topic] && (
                    <span className="accuracy">{completedTopics[topic].accuracy}% best</span>
                  )}
                  <span className="library-arrow">→</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {screen === "progress" && (
          <section className="progress-page">
            <div className="page-heading">
              <div><span>PERFORMANCE</span><h1>Your progress</h1></div>
              <span className="goal-pill">Goal: 80%</span>
            </div>
            <div className="progress-cards">
              <article><span>Topics completed</span><strong>{completedCount}</strong><small>of {categories.length} topics</small></article>
              <article><span>Question bank</span><strong>{mainQuestionBank.length}</strong><small>unique questions</small></article>
              <article><span>Current streak</span><strong>3</strong><small>days in a row</small></article>
            </div>
            <div className="progress-list">
              {categories.map(([topic, count]) => {
                const data = completedTopics[topic];
                return (
                  <div className="progress-row" key={topic}>
                    <span className="progress-topic-icon">{icons[topic] || "•"}</span>
                    <div className="progress-detail">
                      <div><strong>{topic}</strong><span>{data ? `${data.accuracy}% accuracy` : `${count} questions`}</span></div>
                      <div className="progress-track"><span style={{ width: data ? `${data.accuracy}%` : "0%" }} /></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {screen === "quiz" && activeQuestion && (
          <section className="quiz-card" aria-live="polite">
            <aside className="quiz-sidebar">
              <span className="sidebar-label">QUESTION</span>
              <div className="question-number">
                <strong>{String(questionIndex + 1).padStart(2, "0")}</strong>
                <span>/ {pool.length}</span>
              </div>
              <span className="category">{activeQuestion.category}</span>
              <div className="sidebar-progress">
                <span style={{ height: `${Math.max(6, ((questionIndex + 1) / pool.length) * 100)}%` }} />
              </div>
            </aside>
            <div className="quiz-main">
              <div className="question-area">
                <span className="topic-label">{activeQuestion.category} / Knowledge check</span>
                <h1>{activeQuestion.question}</h1>
              </div>
              <div className="answers">
                {activeQuestion.answers.map((answer, index) => {
                  let stateClass = "";
                  if (selectedIndex !== null) {
                    if (index === activeQuestion.correct) stateClass = " correct";
                    if (index === selectedIndex && index !== activeQuestion.correct) stateClass = " wrong";
                  }
                  return (
                    <button
                      type="button"
                      key={answer}
                      className={`answer${selectedIndex === index ? " selected" : ""}${stateClass}`}
                      disabled={selectedIndex !== null}
                      onClick={() => selectAnswer(index)}
                    >
                      <span className="answer-letter">{String.fromCharCode(65 + index)}</span>
                      <span className="answer-text">{answer}</span>
                      <span className="answer-arrow">→</span>
                    </button>
                  );
                })}
              </div>
              <footer className="card-footer">
                <button type="button" className="quit-button" onClick={quitQuiz}><span>×</span> Quit</button>
                <button type="button" className="next-button" disabled={selectedIndex === null} onClick={nextQuestion}>
                  <span>{questionIndex + 1 === pool.length ? "See results" : "Next question"}</span>
                  <span className="button-arrow">→</span>
                </button>
              </footer>
            </div>
          </section>
        )}

        {screen === "result" && (
          <section className="result-card">
            <div className="orbit"><div className="planet">★</div><div className="orbit-ring" /></div>
            <span className="eyebrow">TASK COMPLETE</span>
            <h1>{resultPercentage >= 70 ? "Excellent work!" : "Good effort!"}</h1>
            <p>You have completed this quiz practice session.</p>
            <div className="final-score">
              <strong>{score}</strong>
              <span>out of {answeredCount} correct</span>
            </div>
            <div className="result-actions">
              <button type="button" className="secondary-button" onClick={() => setScreen("dashboard")}>Dashboard</button>
              <button type="button" className="restart-button" onClick={restartTopic}>Try again <span>→</span></button>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default App;
