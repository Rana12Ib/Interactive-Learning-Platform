const buttons = document.querySelectorAll("button");
const message = document.getElementById("message");

function handleAgeSelection(ageRange) {
const encodedAge = encodeURIComponent(ageRange);
window.location.href = `kid.html?age=${encodedAge}`;
}
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    handleAgeSelection(button.textContent);
  });
});

document.querySelectorAll(".age-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const age = btn.dataset.age;

    if (age === "5-7") {
      window.location.href = `kid.html?age=${age}`;
    }
    else {
      alert("Coming soon 🚧")
    }
  })
})