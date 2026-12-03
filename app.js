/*
Student Names: Zulfaruly Ali, Abay Isatay, Kazi Akhmed
Student IDs: 240116046, 240116017, 240116065
Course: PED 379 — Web Programming
Section: [Section number]
Assignment: Midterm 2 Project
*/
"use strict";

// Browser storage uses these names to find previously saved data.
const scorePrefix = "cipherquest.score.";

const keyThreshold = 4;
const pointsPerAnswer = 20;
const chamberCards = document.getElementsByClassName("room");
const bestScores = {};

// The current quiz has a chamber, a question number, and a score.
let chamberId = "code";
let questionIndex = 0;
let quizScore = 0;

const quizTitle = document.getElementById("quiz-title");
const quizIntro = document.getElementById("quiz-intro");
const quizForm = document.getElementById("quiz-form");
const quizArt = document.getElementById("quiz-art");
const quizRoom = document.getElementById("quiz-room");
const quizProgress = document.getElementById("quiz-progress");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizCheck = document.getElementById("quiz-check");
const quizNext = document.getElementById("quiz-next");
const quizFeedback = document.getElementById("quiz-feedback");
const quizStart = document.getElementById("quiz-start");
const quizActions = document.getElementById("quiz-actions");
const quizRestart = document.getElementById("quiz-restart");
const quizResource = document.getElementById("quiz-resource");

// Check that a profile's selected chamber exists on the page.
function hasChamber(id) {
  for (let index = 0; index < chamberCards.length; index++) {
    if (chamberCards[index].getAttribute("data-chamber") === id) {
      return true;
    }
  }

  return false;
}

// Read the saved score for each chamber.
function loadProgress() {
  for (let index = 0; index < chamberCards.length; index++) {
    const card = chamberCards[index];
    const id = card.getAttribute("data-chamber");

    try {
      const savedScore = localStorage.getItem(scorePrefix + id);

      if (savedScore !== null) {
        const score = Number(savedScore);
        const questionCount = chambers[id].questions.length;

        if (Number.isInteger(score) && score >= 0 && score <= questionCount) {
          bestScores[id] = score;
        }
      }
    } catch (error) {
      // The quiz can run even if this browser blocks storage.
    }
  }
}

// Add up the scores and update the chamber cards and progress panel.
function renderProgress() {
  let completedCount = 0;
  let keyCount = 0;
  let correctCount = 0;
  let questionCount = 0;

  for (let index = 0; index < chamberCards.length; index++) {
    const card = chamberCards[index];
    const id = card.getAttribute("data-chamber");
    const total = chambers[id].questions.length;
    const score = bestScores[id];
    const badge = card.getElementsByClassName("status")[0];
    const scoreText = card.getElementsByClassName("room-score")[0];

    questionCount = questionCount + total;

    if (score === undefined) {
      scoreText.textContent = total + " questions";
    } else {
      completedCount = completedCount + 1;
      correctCount = correctCount + score;
      scoreText.textContent = "Best: " + score + "/" + total;
    }

    if (score >= keyThreshold) {
      keyCount = keyCount + 1;
      badge.className = "status complete";
      badge.textContent = "Key earned";
    } else if (id === chamberId && quizForm.hidden === false) {
      badge.className = "status";
      badge.textContent = "In progress";
    } else if (score !== undefined) {
      badge.className = "status complete";
      badge.textContent = "Completed";
    } else {
      badge.className = "status ready";
      badge.textContent = "Ready";
    }
  }

  document.getElementById("rooms-completed").textContent =
    completedCount + " / " + chamberCards.length;
  document.getElementById("experience").textContent = correctCount * pointsPerAnswer;
  document.getElementById("keys-collected").textContent = keyCount + " / " + chamberCards.length;
  document.getElementById("best-answers").textContent = correctCount + " / " + questionCount;
}

// Show the next prompt and build its radio buttons and labels.
function renderQuestion() {
  const chamber = chambers[chamberId];
  const question = chamber.questions[questionIndex];
  const questionNumber = questionIndex + 1;

  quizRoom.textContent =
    chamber.name + " · Question " + questionNumber + " of " + chamber.questions.length;
  quizQuestion.textContent = question.prompt;

  // Empty the fieldset, then put its heading back before adding the new answers.
  quizOptions.textContent = "";
  quizOptions.appendChild(quizQuestion);
  quizOptions.disabled = false;

  for (let index = 0; index < question.options.length; index++) {
    const row = document.createElement("div");
    const input = document.createElement("input");
    const label = document.createElement("label");

    row.className = "option answer";
    input.type = "radio";
    input.name = "answer";
    input.id = "quiz-answer-" + index;
    input.value = index;

    label.htmlFor = input.id;
    label.textContent = question.options[index];

    row.appendChild(input);
    row.appendChild(label);
    quizOptions.appendChild(row);
  }

  quizCheck.hidden = false;
  quizNext.hidden = true;
  quizFeedback.textContent = "";
}

// Start the chosen chamber or replay the current one.
function startQuiz(event) {
  const control = event.currentTarget;
  const selectedChamber = control.getAttribute("data-chamber");

  if (selectedChamber !== null) {
    chamberId = selectedChamber;
  } else if (control === quizStart) {
    chamberId = "code";
  }

  questionIndex = 0;
  quizScore = 0;

  // The quiz uses the same illustration as the selected chamber card.
  const chamberImage = document.getElementById("chamber-image-" + chamberId);
  quizArt.src = chamberImage.getAttribute("src");
  quizArt.alt = chamberImage.alt;
  quizProgress.max = chambers[chamberId].questions.length;
  quizProgress.value = 0;
  quizProgress.hidden = false;

  quizIntro.hidden = true;
  quizStart.hidden = true;
  quizRoom.hidden = false;
  quizActions.hidden = true;
  quizForm.hidden = false;

  renderQuestion();
  renderProgress();

  if (selectedChamber !== null) {
    // Let the card link scroll to the quiz.
    quizTitle.focus({ preventScroll: true });
  } else {
    document.getElementById("quiz-answer-0").focus();
  }
}

// Search the catalog for the subject of the completed quiz.
function findChamberBooks() {
  resourceQuery.value = chambers[chamberId].topic;
  resourceForm.requestSubmit();
  resourceQuery.focus({ preventScroll: true });
}

// Highlight the selected answer and return its position.
function markSelectedAnswer() {
  const inputs = quizOptions.getElementsByTagName("input");
  let selectedIndex = -1;

  for (let index = 0; index < inputs.length; index++) {
    const input = inputs[index];
    const row = input.parentElement;

    if (input.checked) {
      row.classList.add("selected");
      selectedIndex = index;
    } else {
      row.classList.remove("selected");
    }
  }

  return selectedIndex;
}

// Check the answer once, show feedback, and lock the choices.
function checkAnswer(event) {
  event.preventDefault();

  if (quizForm.hidden || quizOptions.disabled) {
    return;
  }

  const selectedIndex = markSelectedAnswer();

  if (selectedIndex === -1) {
    quizFeedback.setAttribute("data-error", "true");
    quizFeedback.textContent = "Choose an answer first.";
    document.getElementById("quiz-answer-0").focus();
    return;
  }

  const chamber = chambers[chamberId];
  const question = chamber.questions[questionIndex];
  const correctInput = document.getElementById("quiz-answer-" + question.answer);

  quizOptions.disabled = true;
  correctInput.parentElement.classList.add("correct");
  quizProgress.value = questionIndex + 1;

  if (selectedIndex === question.answer) {
    quizScore = quizScore + 1;
    quizFeedback.setAttribute("data-error", "false");
    quizFeedback.textContent = "Correct. " + question.explanation;
  } else {
    const correctAnswer = question.options[question.answer];

    quizFeedback.setAttribute("data-error", "true");
    quizFeedback.textContent =
      "The correct answer is “" + correctAnswer + ".” " + question.explanation;
  }

  quizCheck.hidden = true;
  quizNext.hidden = false;

  if (questionIndex + 1 === chamber.questions.length) {
    quizNext.textContent = "See results";
  } else {
    quizNext.textContent = "Next question";
  }

  quizNext.focus();
}

// Advance to the next question or save the completed quiz.
function nextQuestion() {
  if (quizForm.hidden || quizOptions.disabled === false) {
    return;
  }

  const chamber = chambers[chamberId];
  questionIndex = questionIndex + 1;

  if (questionIndex < chamber.questions.length) {
    renderQuestion();
    document.getElementById("quiz-answer-0").focus();
    return;
  }

  const previousScore = bestScores[chamberId];

  // A replay can improve a best score, including a saved score of zero.
  if (previousScore === undefined || quizScore > previousScore) {
    bestScores[chamberId] = quizScore;
  }

  try {
    localStorage.setItem(scorePrefix + chamberId, String(bestScores[chamberId]));
  } catch (error) {
    document.getElementById("progress-note").textContent =
      "Progress will last until you close this page.";
  }

  let result;

  if (quizScore >= keyThreshold) {
    result = "Chamber key earned.";
  } else {
    result = "Score at least four to earn the chamber key.";
  }

  quizForm.hidden = true;
  quizRoom.textContent = chamber.name + " · Complete";
  quizFeedback.setAttribute("data-error", "false");
  quizFeedback.textContent =
    "You scored " + quizScore + " out of " + chamber.questions.length + ". " + result;
  quizResource.textContent = "Find " + chamber.topic + " books";
  quizActions.hidden = false;

  quizRestart.focus();
  renderProgress();
}

// Connect the chamber cards and quiz buttons to their functions.
for (let index = 0; index < chamberCards.length; index++) {
  chamberCards[index].addEventListener("click", startQuiz);
}

quizStart.addEventListener("click", startQuiz);
quizRestart.addEventListener("click", startQuiz);
quizResource.addEventListener("click", findChamberBooks);
quizOptions.addEventListener("change", markSelectedAnswer);
quizForm.addEventListener("submit", checkAnswer);
quizNext.addEventListener("click", nextQuestion);

loadProgress();
renderProgress();

loadProfile();
profileForm.addEventListener("submit", saveProfile);

resourceForm.addEventListener("submit", searchBooks);

// Animate a section once, when the browser first sees it on screen.
function revealSections(entries, observer) {
  for (let index = 0; index < entries.length; index++) {
    const entry = entries[index];

    if (entry.isIntersecting) {
      entry.target.classList.add("section-entered");
      observer.unobserve(entry.target);
    }
  }
}

if (typeof window.IntersectionObserver === "function" && typeof window.matchMedia === "function") {
  const motionAllowed = window.matchMedia("(prefers-reduced-motion: no-preference)");

  if (motionAllowed.matches) {
    const sections = document.getElementsByClassName("reveal-on-scroll");
    const observer = new IntersectionObserver(revealSections, {
      rootMargin: "0px 0px -16px 0px"
    });

    for (let index = 0; index < sections.length; index++) {
      observer.observe(sections[index]);
    }
  }
}
