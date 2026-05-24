document.addEventListener("DOMContentLoaded", () => {
  const readMoreBtn = document.getElementById("read-more-btn");
  const getStartedBtn = document.getElementById("get-started-btn");
  const curriculumSection = document.getElementById("curriculum");
  const whyPlatformSection = document.getElementById("why-platform");
  const leftHand = document.getElementById("left-hand");
  const rightHand = document.getElementById("right-hand");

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

  fadeInSection(curriculumSection);
  fadeInSection(whyPlatformSection);

  // Read More → scroll to curriculum
  if (readMoreBtn && curriculumSection) {
    readMoreBtn.addEventListener("click", () => {
      curriculumSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Get Started → go to age selector
  if (getStartedBtn) {
    getStartedBtn.addEventListener("click", () => {
      window.location.href = "age-selector.html";
    });
  }

  // Hand animation
  if (leftHand && rightHand) {
    setTimeout(() => {
      leftHand.style.transform = "translateY(-50%) translateX(250px)";
      rightHand.style.transform = "translateY(-50%) translateX(-250px)";
    }, 100);
  }
});
