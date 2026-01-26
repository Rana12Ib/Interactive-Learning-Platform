document.addEventListener("DOMContentLoaded", () => {
  // Buttons
  const readMoreBtn = document.getElementById("read-more-btn");
  const getStartedBtn = document.getElementById("get-started-btn");

  // Sections
  const curriculumSection = document.getElementById("curriculum");
  const whyPlatformSection = document.getElementById("why-platform");

  // Fade-in animation for sections
  function fadeInSection(section) {
    section.style.opacity = 0;
    section.style.transform = "translateY(20px)";
    section.style.transition = "opacity 0.6s ease, transform 0.6s ease";

    requestAnimationFrame(() => {
      section.style.opacity = 1;
      section.style.transform = "translateY(0)";
    });
  }

  // Animate sections on load
  fadeInSection(curriculumSection);
  fadeInSection(whyPlatformSection);

  // Read More scroll
  if (readMoreBtn && curriculumSection) {
    readMoreBtn.addEventListener("click", () => {
      curriculumSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Get Started button navigation
  if (getStartedBtn) {
    getStartedBtn.addEventListener("click", () => {
      window.location.href = "index.html";
    });
  }
});
window.addEventListener('DOMContentLoaded', () => {
  const leftHand = document.getElementById('left-hand');
  const rightHand = document.getElementById('right-hand');

  // Trigger animation slightly after load
  setTimeout(() => {
    leftHand.style.transform = 'translateY(-50%) translateX(250px)'; // move to center
    rightHand.style.transform = 'translateY(-50%) translateX(-250px)'; // move to center
  }, 100); // small delay to ensure CSS transition
});