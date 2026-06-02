const email = "kishankarthick.as2024csecs@sece.ac.in";
const typedRoles = [
  "Cybersecurity Student",
  "Penetration Testing Enthusiast",
  "CTF Player",
  "Security Researcher"
];

const loader = document.getElementById("loader");
const header = document.getElementById("siteHeader");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const backToTop = document.getElementById("backToTop");
const typedText = document.getElementById("typedText");

window.addEventListener("load", () => {
  setTimeout(() => loader.classList.add("hidden"), 700);
});

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

function typeLoop(roleIndex = 0, charIndex = 0, deleting = false) {
  const current = typedRoles[roleIndex];
  typedText.textContent = current.slice(0, charIndex);

  if (!deleting && charIndex === current.length) {
    setTimeout(() => typeLoop(roleIndex, charIndex, true), 1100);
    return;
  }

  if (deleting && charIndex === 0) {
    typeLoop((roleIndex + 1) % typedRoles.length, 0, false);
    return;
  }

  const nextChar = deleting ? charIndex - 1 : charIndex + 1;
  setTimeout(() => typeLoop(roleIndex, nextChar, deleting), deleting ? 42 : 78);
}

typeLoop();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");

    entry.target.querySelectorAll(".skill").forEach((skill) => {
      const bar = skill.querySelector("i");
      bar.style.width = `${skill.dataset.level}%`;
    });

    if (entry.target.classList.contains("stat-card")) animateCounter(entry.target);
    entry.target.querySelectorAll(".stat-card").forEach(animateCounter);
  });
}, { threshold: 0.18 });

document.querySelectorAll(".reveal, .stat-card").forEach((item) => revealObserver.observe(item));

function animateCounter(card) {
  if (card.dataset.done) return;
  card.dataset.done = "true";
  const number = card.querySelector("[data-counter]");
  if (!number) return;

  const target = Number(number.dataset.counter);
  const duration = 1200;
  const start = performance.now();

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    number.textContent = `${Math.floor(eased * target)}+`;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

const sections = [...document.querySelectorAll("main section[id]")];
const navItems = [...document.querySelectorAll(".nav-links a")];

function updateChrome() {
  header.classList.toggle("scrolled", window.scrollY > 20);
  backToTop.classList.toggle("show", window.scrollY > 600);

  const current = sections
    .filter((section) => window.scrollY >= section.offsetTop - 140)
    .pop();

  navItems.forEach((link) => {
    link.classList.toggle("active", current && link.getAttribute("href") === `#${current.id}`);
  });
}

window.addEventListener("scroll", updateChrome, { passive: true });
updateChrome();

backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

document.getElementById("copyEmail").addEventListener("click", async (event) => {
  try {
    await navigator.clipboard.writeText(email);
    event.currentTarget.textContent = "Email Copied";
  } catch {
    event.currentTarget.textContent = email;
  }

  setTimeout(() => {
    event.currentTarget.textContent = "Copy Email";
  }, 1800);
});

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const formNote = document.getElementById("formNote");
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Portfolio contact from ${data.get("name")}`);
  const body = encodeURIComponent(`${data.get("message")}\n\nFrom: ${data.get("name")} <${data.get("email")}>`);
  formNote.textContent = "Opening your email client...";
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
});

function setupMatrixRain() {
  const canvas = document.getElementById("matrixCanvas");
  const ctx = canvas.getContext("2d");
  const glyphs = "01{}[]<>/\\#$SECURITYCTF";
  let columns = [];
  let width = 0;
  let height = 0;
  const fontSize = 16;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    columns = Array.from({ length: Math.floor(width / fontSize) }, () => Math.random() * height);
  }

  function draw() {
    ctx.fillStyle = "rgba(10, 10, 10, 0.08)";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "#00ff88";
    ctx.font = `${fontSize}px monospace`;

    columns.forEach((y, index) => {
      const text = glyphs[Math.floor(Math.random() * glyphs.length)];
      ctx.fillText(text, index * fontSize, y);
      columns[index] = y > height + Math.random() * 10000 ? 0 : y + fontSize;
    });

    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
}

function setupParticles() {
  const canvas = document.getElementById("particleCanvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let width = 0;
  let height = 0;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(90, Math.floor(width / 18));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      size: Math.random() * 2 + 0.8
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < 0 || particle.x > width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > height) particle.vy *= -1;

      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 217, 255, 0.75)";
      ctx.fill();

      for (let next = index + 1; next < particles.length; next += 1) {
        const other = particles[next];
        const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
        if (distance > 120) continue;

        ctx.strokeStyle = `rgba(0, 255, 136, ${0.16 * (1 - distance / 120)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(other.x, other.y);
        ctx.stroke();
      }
    });

    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
}

setupMatrixRain();
setupParticles();
