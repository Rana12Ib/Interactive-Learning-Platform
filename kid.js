const ageInfo = document.getElementById("age-info");
const params = new URLSearchParams(window.location.search);
const age = params.get("age");

if (age) {
  ageInfo.textContent = `You chose the ${age} path.`;
}
else {
  ageInfo.textContent = "Let's grow something together.";
}