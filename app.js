const tasks = [
  {subject:"Mathematics", task:"Problem Set 4", due:"Friday"},
  {subject:"Computer Science", task:"Database mini-project", due:"Saturday"}
];
const exams = [{subject:"Physics", date:"Monday, 9:00 AM"}];
const micButton = document.getElementById("micButton");
const micStatus = document.getElementById("micStatus");
const language = document.getElementById("language");
const responseTitle = document.getElementById("responseTitle");
const responseText = document.getElementById("responseText");
const speakButton = document.getElementById("speakButton");
let lastAnswer = "";

function answerQuestion(rawQuestion) {
  const q = rawQuestion.toLowerCase();
  let title = "Here is your student update";
  let answer;
  if (q.includes("assignment") || q.includes("homework") || q.includes("due")) {
    answer = `You have ${tasks.length} sample assignments due this week. ${tasks.map(t => `${t.subject}: ${t.task}, due ${t.due}`).join(". ")}.`;
  } else if (q.includes("exam") || q.includes("test")) {
    answer = `Your next sample exam is ${exams[0].subject}, scheduled for ${exams[0].date}. Remember to revise your notes.`;
  } else if (q.includes("study") || q.includes("plan") || q.includes("today")) {
    answer = "Your sample study plan for today has three tasks: revise Mathematics for 30 minutes, review your Computer Science notes for 30 minutes, and spend 20 minutes preparing Physics questions.";
  } else if (q.includes("hello") || q.includes("hi")) {
    answer = "Hello! I am your Campus Voice Assistant. You can ask me about assignments, exams or your study plan.";
  } else {
    answer = "I can help with assignments due this week, your next exam, or today's study plan. Try asking one of those questions.";
  }
  responseTitle.textContent = title;
  responseText.textContent = answer;
  lastAnswer = answer;
  speakButton.disabled = false;
}
document.getElementById("askForm").addEventListener("submit", e => {
  e.preventDefault();
  const input = document.getElementById("questionInput");
  if (!input.value.trim()) return;
  answerQuestion(input.value.trim());
  micStatus.textContent = "Question received.";
});
document.querySelectorAll(".suggestion").forEach(button => {
  button.addEventListener("click", () => answerQuestion(button.dataset.question));
});
speakButton.addEventListener("click", () => {
  if (!lastAnswer || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(lastAnswer);
  utterance.lang = language.value;
  window.speechSynthesis.speak(utterance);
});
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!SpeechRecognition) {
  micButton.disabled = true;
  micStatus.textContent = "Voice input is not supported in this browser. Please use Google Chrome or type your question.";
} else {
  const recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.onstart = () => {
    micButton.classList.add("listening");
    micStatus.textContent = "Listening... Speak now.";
  };
  recognition.onend = () => micButton.classList.remove("listening");
  recognition.onerror = event => {
    micStatus.textContent = event.error === "not-allowed"
      ? "Microphone permission was blocked. Allow microphone access in your browser."
      : "I couldn't hear that clearly. Please try again or type your question.";
  };
  recognition.onresult = event => {
    const transcript = event.results[0][0].transcript;
    document.getElementById("questionInput").value = transcript;
    micStatus.textContent = `You said: "${transcript}"`;
    answerQuestion(transcript);
  };
  micButton.addEventListener("click", () => {
    recognition.lang = language.value;
    try { recognition.start(); } catch (error) { micStatus.textContent = "Please wait a moment and try again."; }
  });
}

// Personal Assignment Manager
let personalAssignments = JSON.parse(
  localStorage.getItem("campusPersonalAssignments") || "[]"
);

const assignmentForm = document.getElementById("assignmentForm");
const assignmentList = document.getElementById("assignmentList");

function savePersonalAssignments() {
  localStorage.setItem(
    "campusPersonalAssignments",
    JSON.stringify(personalAssignments)
  );
}

function renderPersonalAssignments() {
  assignmentList.replaceChildren();

  if (personalAssignments.length === 0) {
    assignmentList.textContent = "No assignments yet. Add your first task!";
    return;
  }

  personalAssignments.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "assignment-item";

    const details = document.createElement("div");
    const heading = document.createElement("strong");
    heading.textContent = item.subject + " - " + item.name;

    const date = document.createElement("p");
    date.textContent = "Due: " + item.date +
      (item.completed ? " | Completed" : " | Pending");

    details.append(heading, date);

    const actions = document.createElement("div");

    const doneButton = document.createElement("button");
    doneButton.className = "done";
    doneButton.textContent = item.completed ? "Undo" : "Done";
    doneButton.addEventListener("click", () => {
      personalAssignments[index].completed =
        !personalAssignments[index].completed;
      savePersonalAssignments();
      renderPersonalAssignments();
    });

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      personalAssignments.splice(index, 1);
      savePersonalAssignments();
      renderPersonalAssignments();
    });

    actions.append(doneButton, deleteButton);
    card.append(details, actions);
    assignmentList.append(card);
  });
}

assignmentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  personalAssignments.push({
    subject: document.getElementById("assignmentSubject").value.trim(),
    name: document.getElementById("assignmentName").value.trim(),
    date: document.getElementById("assignmentDate").value,
    completed: false
  });

  savePersonalAssignments();
  renderPersonalAssignments();
  assignmentForm.reset();
});

renderPersonalAssignments();
