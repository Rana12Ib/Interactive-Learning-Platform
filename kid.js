const ageInfo = document.getElementById("age-info");
const params = new URLSearchParams(window.location.search);
const age = params.get("age");

if (age !== "5-7") {
  document.body.innerHTML = "<h2>Coming soon 🚧</h2>";
  throw new Error("Age not supported yet");
}
console.log("kid.js loaded");

function isLessonComplete(id) {
return localStorage.getItem(`lesson-complete-${id}`) === "true";
}

console.log("lessonList:", lessonList);
if (age) {
  ageInfo.textContent = `This space is designed for curious learners around ${age}.`;
}
else {
  ageInfo.textContent = "Let's grow something together.";
}
const lessonListEl = document.getElementById("lesson-list");


lessonList.forEach((lesson, index) => {
    const li = document.createElement("li");
    li.textContent = lesson.title;
    
    const completed = isLessonComplete(lesson.id);
    const prevLesson = lessonList[index - 1];

    const unlocked = !lesson.locked || (prevLesson && isLessonComplete(prevLesson.id)); 
    
  if (completed) {
    li.classList.add("completed");
    li.innerHTML = `✅ ${lesson.title}`;
  }
  if (!unlocked) {
    li.classList.add("locked");
  }
  else {
    li.classList.add("unlocked");
    li.addEventListener("click", () => {
      window.location.href = `lesson-robot.html?lesson=${lesson.id}`;
    });
  }

    lessonListEl.appendChild(li);
});

const resetBtn = document.getElementById("reset-progress");
console.log("resetBtn:", resetBtn);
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