const quizForm = document.getElementById("quizForm");
const submitBtn = document.getElementById("submitQuiz");
const resultPanel = document.getElementById("resultPanel");
const rewardPanel = document.getElementById("rewardPanel");
const historyContainer = document.getElementById("attemptHistory");

const PASS_THRESHOLD = 70;
const QUIZ_QUESTION_COUNT = 12;
const ATTEMPT_KEY = "frontend_quiz_attempts";

let questions = [];
let quizStarted = false;
let quizSubmitted = false;

const escapeHtml = (value) => {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
};

const shuffleArray = (arr) => {
  const cloned = [...arr];
  for (let i = cloned.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [cloned[i], cloned[j]] = [cloned[j], cloned[i]];
  }
  return cloned;
};

const beforeUnloadHandler = (event) => {
  if (quizStarted && !quizSubmitted) {
    event.preventDefault();
    event.returnValue = "";
  }
};

const enableLeaveWarning = () => {
  window.addEventListener("beforeunload", beforeUnloadHandler);
};

const disableLeaveWarning = () => {
  window.removeEventListener("beforeunload", beforeUnloadHandler);
};

const renderAttemptHistory = () => {
  const attempts = JSON.parse(localStorage.getItem(ATTEMPT_KEY) || "[]");

  if (!attempts.length) {
    historyContainer.innerHTML = "<p>No attempts yet. Complete the quiz to create your first record.</p>";
    return;
  }

  const list = attempts
    .slice()
    .reverse()
    .map(
      (attempt) =>
        `<li><strong>${attempt.timestamp}</strong>: ${attempt.score}/${attempt.total} (${attempt.percentage}%) - ${attempt.passed ? "Pass" : "Fail"}</li>`
    )
    .join("");

  historyContainer.innerHTML = `<ol class="attempt-list">${list}</ol>`;
};

const saveAttempt = (attempt) => {
  const attempts = JSON.parse(localStorage.getItem(ATTEMPT_KEY) || "[]");
  attempts.push(attempt);
  localStorage.setItem(ATTEMPT_KEY, JSON.stringify(attempts));
};

const renderQuiz = () => {
  // 选择分配的所有题目，生成对应的 HTML 结构
  const html = questions
    .map((q, qIndex) => {
      const options = q.options
      // 选项部分
        .map(
          (option, oIndex) => `
            <label>
              <input type="radio" name="q-${qIndex}" value="${oIndex}" /> ${escapeHtml(option)}
            </label>`
        )
        .join("");

      return `
        <article class="quiz-question">
          <h3>Q${qIndex + 1}. ${escapeHtml(q.question)}</h3>
          <div class="options">${options}</div>
        </article>
      `;
    })
    .join("");

  quizForm.innerHTML = html;

  quizForm.addEventListener("change", () => {
    // 只要用户对任何一个问题做出选择，就认为 quiz 已经开始了，启用离开警告
    if (!quizStarted) {
      quizStarted = true;
      enableLeaveWarning();
    }
  });
};

// 奖励部分 - 通过后调用公共 API 获取一个随机笑话作为奖励内容展示
const fetchReward = async () => {
  try {
    const response = await fetch("https://official-joke-api.appspot.com/random_joke");
    if (!response.ok) {
      throw new Error("Reward API unavailable");
    }

    const reward = await response.json();
    rewardPanel.hidden = false;
    rewardPanel.innerHTML = `
      <h2>Reward Unlocked</h2>
      <p class="notice success">Congratulations, you passed. Here is your dynamic reward from a public API:</p>
      <p><strong>Badge:</strong> Web Fundamentals Achiever</p>
      <p><strong>Bonus content:</strong> ${reward.setup} ${reward.punchline}</p>
    `;
  } catch (error) {
    rewardPanel.hidden = false;
    rewardPanel.innerHTML = `
      <h2>Reward Unlocked</h2>
      <p class="notice success">You passed. Reward API fetch failed this time, but your pass result is saved.</p>
    `;
  }
};

const markQuiz = async () => {
  const selectedAnswers = questions.map((_, qIndex) => {
    // 对每个问题，找到用户选择的选项索引，如果没有选择则返回 null
    const selected = quizForm.querySelector(`input[name="q-${qIndex}"]:checked`);
    return selected ? Number(selected.value) : null;
  });

  const score = selectedAnswers.reduce((total, answer, index) => {
    // 对答案
    return answer === questions[index].answerIndex ? total + 1 : total;
  }, 0);

  const total = questions.length;
  const percentage = Number(((score / total) * 100).toFixed(2));
  const passed = percentage >= PASS_THRESHOLD;

  quizSubmitted = true;
  disableLeaveWarning();

  const attempt = {
    score,
    total,
    percentage,
    passed,
    timestamp: new Date().toLocaleString()
  };

  saveAttempt(attempt);
  renderAttemptHistory();

  resultPanel.hidden = false;
  resultPanel.innerHTML = `
    <h2>Current Attempt Result</h2>
    <p><strong>Score:</strong> ${score}/${total}</p>
    <p><strong>Percentage:</strong> ${percentage}%</p>
    <p><strong>Status:</strong> ${passed ? "Pass" : "Fail"} (Pass threshold: ${PASS_THRESHOLD}%)</p>
  `;

  if (passed) {
    await fetchReward();
  } else {
    rewardPanel.hidden = true;
    rewardPanel.innerHTML = "";
  }
};

const initQuiz = async () => {
  renderAttemptHistory();

  try {
    const response = await fetch("data/quiz-questions.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error("Unable to load local question file");
    }

    const data = await response.json();
    // 先打乱全部题目，再截取前 12 题，确保每次都是随机的 12 题
    questions = shuffleArray(data).slice(0, QUIZ_QUESTION_COUNT);
    renderQuiz();
  } catch (error) {
    quizForm.innerHTML = `<p class="notice error">Failed to load questions dynamically: ${error.message}</p>`;
    submitBtn.disabled = true;
  }
};

submitBtn.addEventListener("click", async (event) => {
  event.preventDefault();
  await markQuiz();
});

initQuiz();
