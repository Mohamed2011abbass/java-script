// =======================
// الأسئلةة)
// =======================
const questions = [
  { q: "ما عاصمة مصر؟", a: "القاهرة" },
  { q: "كم عدد كواكب المجموعة الشمسية؟", a: "8" },
  { q: "ما هو أكبر محيط في العالم؟", a: "المحيط الهادئ" },
  { q: "كم عدد أيام الأسبوع؟", a: "7" },
  { q: "ما لون السماء؟", a: "أزرق" },
  { q: "ما هو أسرع حيوان بري؟", a: "الفهد" },
  { q: "كم عدد حروف اللغة العربية؟", a: "28" },
  { q: "ما هو أطول نهر في العالم؟", a: "النيل" },
  { q: "كم عدد القارات؟", a: "7" },
  { q: "ما هو الكوكب الأحمر؟", a: "المريخ" },
];

let index = 0; // رقم السؤال الحالي
let score = 0; // الدرجة
let timeLeft = 10; // الوقت
let timer; // التايمر

// عناصر HTML
const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");
const resultEl = document.getElementById("result");
const submitBtn = document.getElementById("submit");

// إنشاء عنصر للتايمر
const timerEl = document.createElement("div");
timerEl.style.marginTop = "10px";
timerEl.style.fontWeight = "bold";
document.querySelector(".quiz-box").prepend(timerEl);

// =======================
// عرض السؤال
// =======================
function showQuestion() {
  questionEl.textContent = questions[index].q;
  answerEl.value = "";
  resultEl.textContent = "";
  resultEl.className = "result";
  timeLeft = 10;
  timerEl.textContent = "⏱️ الوقت: 10 ثواني";

  startTimer();
}

// =======================
// تشغيل التايمر
// =======================
function startTimer() {
  clearInterval(timer);

  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = "⏱️ الوقت: " + timeLeft + " ثواني";

    if (timeLeft === 0) {
      clearInterval(timer);
      showCorrectAnswer();
    }
  }, 1000);
}

// =======================
// فحص الإجابة
// =======================
function checkAnswer() {
  clearInterval(timer);

  const userAnswer = answerEl.value.trim();

  if (userAnswer === questions[index].a) {
    score++;
    resultEl.textContent = "إجابة صحيحة ✅";
    resultEl.classList.add("correct");
  } else {
    showCorrectAnswer();
    return;
  }

  nextQuestion();
}

// إظهار الإجابة الصحيحة
function showCorrectAnswer() {
  resultEl.textContent = "إجابة خاطئة ❌ | الصحيح هو: " + questions[index].a;
  resultEl.classList.add("wrong");

  nextQuestion();
}

// الانتقال للسؤال التالي
function nextQuestion() {
  setTimeout(() => {
    index++;

    if (index < questions.length) {
      showQuestion();
    } else {
      endQuiz();
    }
  }, 1500);
}

// نهاية الكويز
function endQuiz() {
  questionEl.textContent = "🎉 انتهى الاختبار";
  answerEl.style.display = "none";
  submitBtn.style.display = "none";
  timerEl.style.display = "none";

  resultEl.textContent = `درجتك النهائية: ${score} من 10`;
  resultEl.className = "result correct";
}

submitBtn.addEventListener("click", checkAnswer);

showQuestion();
