const ageInfo = document.getElementById("age-info");
const params = new URLSearchParams(window.location.search);
const age = params.get("age");

if (age) {
  ageInfo.textContent = `This space is designed for curious learners around ${age}.`;
}
else {
  ageInfo.textContent = "Let's grow something together.";
}