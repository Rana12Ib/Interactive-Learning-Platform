const ageInfo = document.getElementById("age-info");
const params = new URLSearchParams(window.location.search);
const age = params.get("age");

if (age !== "5-7") {
  document.body.innerHTML = "<main class='container'><h2>Coming soon 🚧</h2><p><a href='index.html'>← Go back</a></p></main>";
  throw new Error("Age not supported yet");
}

function isLessonComplete(id) {
  return localStorage.getItem(`lesson-complete-${id}`) === "true";
}

if (age) {
  ageInfo.textContent = `This space is designed for curious learners around ${age}.`;
} else {
  ageInfo.textContent = "Let's grow something together.";
}

const lessonListEl = document.getElementById("lesson-list");

lessonList.forEach((lesson, index) => {
  const li = document.createElement("li");
  const completed = isLessonComplete(lesson.id);
  const prevLesson = lessonList[index - 1];
  const unlocked = !lesson.locked || (prevLesson && isLessonComplete(prevLesson.id));

  if (completed) {
    li.classList.add("completed");
    li.innerHTML = `✅ ${lesson.title}`;
    li.setAttribute("aria-label", `${lesson.title} – completed`);
  } else {
    li.textContent = lesson.title;
  }

  if (!unlocked) {
    li.classList.add("locked");
    li.setAttribute("aria-disabled", "true");
    li.setAttribute("aria-label", `${lesson.title} – locked`);
  } else {
    li.classList.add("unlocked");
    li.setAttribute("tabindex", "0");
    li.setAttribute("role", "button");
    li.setAttribute("aria-label", `Start lesson: ${lesson.title}`);

    const goToLesson = () => {
      window.location.href = `lesson-robot.html?lesson=${lesson.id}`;
    };

    li.addEventListener("click", goToLesson);
    li.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        goToLesson();
      }
    });
  }

  lessonListEl.appendChild(li);
});

const resetBtn = document.getElementById("reset-progress");

if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith("lesson-complete-")) {
        localStorage.removeItem(key);
      }
    });
    location.reload();
  });
}
