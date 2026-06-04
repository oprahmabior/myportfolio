const glow = document.querySelector(".cursor-glow");
const dot = document.querySelector(".cursor-dot");

let mouseX = 0;
let mouseY = 0;

let glowX = 0;
let glowY = 0;

window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  // instant dot
  dot.style.left = mouseX + "px";
  dot.style.top = mouseY + "px";
});

// smooth trailing animation
function animateCursor() {
  glowX += (mouseX - glowX) * 0.08;
  glowY += (mouseY - glowY) * 0.08;

  glow.style.left = glowX + "px";
  glow.style.top = glowY + "px";

  requestAnimationFrame(animateCursor);
}

animateCursor();

// projects animation
const projects = document.querySelectorAll(".project");

// about + contact animation
const reveals = document.querySelectorAll(".reveal");

// language rows
const languageRows = document.querySelectorAll(".language-row");

window.addEventListener("scroll", () => {

  const trigger = window.innerHeight * 0.85;

  projects.forEach(project => {
    if (project.getBoundingClientRect().top < trigger) {
      project.classList.add("show");
    }
  });

  reveals.forEach(section => {
    if (section.getBoundingClientRect().top < trigger) {
      section.classList.add("show");
    }
  });

  languageRows.forEach(row => {
    if (row.getBoundingClientRect().top < trigger) {
      row.classList.add("show");
    }
  });

});