const message = document.getElementById("message");

document.querySelectorAll(".age-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const age = btn.dataset.age;
    if (age === "5-7") {
      window.location.href = `kid.html?age=${age}`;
    } else {
      // Replace alert with inline message - friendlier and no popup
      if (message) {
        message.textContent = "This age group is coming soon! Check back later 🌱";
      }
    }
  });
});
