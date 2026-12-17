/* ========== EDIT YOUR DETAILS HERE ========== */
const links = {
  github: "",    // e.g. "https://github.com/yourusername"
  linkedin: "",  // e.g. "https://www.linkedin.com/in/yourusername"
  resume: ""     // e.g. "assets/resume.pdf"
};
const email = "yourname@example.com";   // also change it in index.html

// Delete any skill you have not learned. Change the level after the colon.
const skills = {
  "Programming languages": ["C: Developing", "Python: Beginner", "Java: Beginner", "JavaScript: Beginner"],
  "Web development": ["HTML: Developing", "CSS: Developing", "JavaScript: Beginner"],
  "CS fundamentals": ["Data Structures and Algorithms: Learning", "Object-Oriented Programming: Learning", "DBMS: Learning", "Computer Networks: Learning", "Operating Systems: Learning"],
  "Tools and platforms": ["Git and GitHub: Beginner", "VS Code: Developing", "MySQL: Beginner", "Linux basics: Learning"]
};

// Achievements. Format: [category, title, description, date, proof image, link]
// Replace samples with real ones. Set sample to false once none are left.
const achievements = [
  ["Academic", "Semester result", "Add your SGPA, subject rank or department recognition.", "[Academic year]", "", ""],
  ["Programming", "Coding practice", "Add problems solved on HackerRank or a contest you entered.", "[Month, year]", "", ""],
  ["Projects", "Project milestone", "Add a project you finished, such as this portfolio or a calculator.", "[Month, year]", "", ""],
  ["Technical events", "Event participation", "Add a hackathon, workshop or paper presentation you joined.", "[Month, year]", "", ""],
  ["Learning", "Course completion", "Add an NPTEL or online course you completed.", "[Month, year]", "", ""],
  ["Leadership", "Community contribution", "Add volunteering, coding club work or a peer-learning session.", "[Month, year]", "", ""]
];
const sample = true;

// Projects: [title, description, technologies, image, GitHub link, demo link]
const projects = [
  ["Portfolio Website", "A responsive site presenting my learning journey.", "HTML, CSS, JavaScript"],
  ["Simple Calculator", "Basic arithmetic with a clean button layout.", "HTML, CSS, JavaScript"],
  ["Student Record System", "Add, search and update student records.", "Python"],
  ["To-Do List", "Add, complete and delete daily tasks.", "JavaScript"],
  ["Library Management", "Track books, members and issue dates.", "Python, MySQL"],
  ["Number Guessing Game", "Guess a random number using hints.", "Python"],
  ["Tic-Tac-Toe", "A two-player game with win detection.", "HTML, CSS, JavaScript"]
];

// Certificates: [title, organisation, date, image]
const certificates = ["Programming", "Python", "Web development", "Database", "Technical workshop", "Online course"]
  .map(name => [name + " certificate (sample)", "[Issuing organisation]", "[Completion date]", ""]);

// Activities: [type, what you did]
const activities = [
  ["College workshop", "topic and what you learned"], ["Technical seminar", "topic"],
  ["Coding bootcamp", "organiser and focus"], ["Hackathon", "your team and idea"],
  ["Department activity", "your part"], ["Tech fest", "events you joined"],
  ["Volunteering", "your responsibility"], ["Peer-learning session", "topic you shared or studied"]
];

/* ========== PAGE CODE ========== */
const $ = id => document.getElementById(id);
document.documentElement.classList.add("js");

// Creates a placeholder picture when no image path is given
function placeholder(text, w = 600, h = 360) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#2b375c"/><text x="50%" y="50%" fill="#C4B5FD" font-family="sans-serif" font-size="30" text-anchor="middle">${text}</text></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}
$("photo").src = placeholder("Your photo", 400, 460);

// Build the sections from the lists above
$("skillList").innerHTML = Object.entries(skills).map(([group, list]) =>
  `<article class="card"><h3>${group}</h3>${list.map(s => `<span class="tag">${s}</span>`).join("")}</article>`).join("");

function showAchievements(category) {
  $("achList").innerHTML = achievements
    .filter(a => category === "All" || a[0] === category)
    .map(([cat, title, text, date, image, link]) => `<article class="card">
      <img src="${image || placeholder("Proof image")}" alt="Proof for ${title}">
      <h3>${sample ? "Sample: " : ""}${title}</h3><p>${text}</p>
      <span class="tag">${cat}</span><span class="tag">${date}</span><br>
      <button class="btn" data-preview="${title}" data-image="${image}">View proof</button>
      <button class="btn ghost" data-url="${link}">Related link</button></article>`).join("");
}
$("achTabs").innerHTML = ["All", ...new Set(achievements.map(a => a[0]))]
  .map(c => `<button class="btn ghost" aria-pressed="false">${c}</button>`).join("");
function selectTab(button) {
  [...$("achTabs").children].forEach(b => {
    b.classList.toggle("ghost", b !== button);
    b.setAttribute("aria-pressed", b === button);
  });
  showAchievements(button.textContent);
}
$("achTabs").addEventListener("click", e => { if (e.target.matches("button")) selectTab(e.target); });
selectTab($("achTabs").firstElementChild);

$("projectList").innerHTML = projects.map(([title, text, tech, image, repo = "", demo = ""]) => `<article class="card">
  <img src="${image || placeholder(title)}" alt="Preview of ${title}"><h3>${title}</h3><p>${text}</p>
  <span class="tag">${tech}</span><br>
  <button class="btn" data-url="${repo}">GitHub</button><button class="btn ghost" data-url="${demo}">Live demo</button></article>`).join("");

$("certList").innerHTML = certificates.map(([title, org, date, image]) => `<article class="card">
  <img src="${image || placeholder("Certificate")}" alt="${title}"><h3>${title}</h3><p>${org}<br>${date}</p>
  <button class="btn" data-preview="${title}" data-image="${image}">View certificate</button></article>`).join("");

$("activityList").innerHTML = activities.map(([type, detail]) =>
  `<li><h3>${type}</h3><p>[Date]: add ${detail}.</p></li>`).join("");

// Messages, links and certificate preview
let timer;
function toast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  clearTimeout(timer);
  timer = setTimeout(() => $("toast").classList.remove("show"), 2500);
}
document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  const { link, url, preview, image } = b.dataset;
  if (link !== undefined || url !== undefined) {
    const target = link ? links[link] : url;
    if (!target) return toast("This link has not been added yet.");
    if (link === "resume") {
      const a = document.createElement("a");
      a.href = target; a.download = ""; a.click();
    } else window.open(target, "_blank", "noopener");
  }
  if (preview !== undefined) {
    $("previewTitle").textContent = preview;
    $("previewImg").src = image || placeholder("Add your certificate image");
    $("previewImg").alt = preview;
    $("preview").showModal();
  }
});

// Hamburger menu
function setMenu(open) {
  $("menu").classList.toggle("open", open);
  $("menuBtn").setAttribute("aria-expanded", open);
}
$("menuBtn").onclick = () => setMenu(!$("menu").classList.contains("open"));
$("menu").onclick = () => setMenu(false);

// Dark / light mode (remembered if the browser allows)
try { if (localStorage.getItem("theme") !== "dark") document.documentElement.classList.add("light"); } catch (e) {}
$("themeBtn").onclick = () => {
  const light = document.documentElement.classList.toggle("light");
  try { localStorage.setItem("theme", light ? "light" : "dark"); } catch (e) {}
};

// Scroll: reveal sections, highlight the menu, show back-to-top
function onScroll() {
  document.querySelectorAll(".reveal").forEach(s => {
    if (s.getBoundingClientRect().top < innerHeight - 80) s.classList.add("visible");
  });
  let current = "home";
  document.querySelectorAll("main section").forEach(s => {
    if (s.getBoundingClientRect().top <= 150) current = s.id;
  });
  if (current === "education") current = "activities";
  if (innerHeight + scrollY >= document.body.scrollHeight - 5) current = "contact";
  document.querySelectorAll("#menu a").forEach(a => a.classList.toggle("active", a.hash === "#" + current));
  $("topBtn").classList.toggle("show", scrollY > 500);
}
addEventListener("scroll", onScroll);
onScroll();
$("topBtn").onclick = () => scrollTo({ top: 0 });

// Typing animation
const words = ["learning to code", "building small projects", "exploring web design", "a curious BCA student"];
let word = 0, length = 0, deleting = false;
function type() {
  $("typed").textContent = words[word].slice(0, length);
  let delay = deleting ? 40 : 90;
  if (!deleting && length === words[word].length) { deleting = true; delay = 1500; }
  else if (deleting && length === 0) { deleting = false; word = (word + 1) % words.length; }
  else length += deleting ? -1 : 1;
  setTimeout(type, delay);
}
type();

// Contact form validation (opens the visitor's email app; nothing goes to a server)
$("form").addEventListener("submit", e => {
  e.preventDefault();
  const fields = [...e.target.querySelectorAll("input, textarea")];
  let valid = true;
  fields.forEach(f => {
    let error = "";
    if (!f.value.trim()) error = "Enter your " + f.name + ".";
    else if (f.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim())) error = "Enter an email like name@example.com.";
    f.nextElementSibling.textContent = error;
    f.setAttribute("aria-invalid", !!error);
    if (error) valid = false;
  });
  $("formStatus").textContent = "";
  if (!valid) return;
  const [name, from, subject, message] = fields.map(f => f.value.trim());
  location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message + "\n\n" + name + " (" + from + ")")}`;
  $("formStatus").textContent = "Your message is not sent yet. Send it from your email app.";
});
$("year").textContent = new Date().getFullYear();

/* ===== Web spray when you move to a new section ===== */
const web = document.createElement("div");
web.className = "web";
web.setAttribute("aria-hidden", "true");
// Draw the web: straight strands from the corner, joined by curved rings
const point = (r, i) => [r * Math.cos(i * Math.PI / 12), r * Math.sin(i * Math.PI / 12)].map(Math.round);
let path = "";
for (let i = 0; i <= 6; i++) path += `M0 0L${point(300, i)}`;
for (let r = 50; r <= 260; r += 42) {
  path += `M${point(r, 0)}`;
  for (let i = 1; i <= 6; i++) path += `Q${point(r * 0.85, i - 0.5)} ${point(r, i)}`;
}
web.innerHTML = `<svg viewBox="0 0 300 300"><path d="${path}" pathLength="1"/></svg>`;
document.body.appendChild(web);

let lastSection = "home", fromRight = false;
addEventListener("scroll", () => {
  let now = "home";
  document.querySelectorAll("main section").forEach(s => {
    if (s.getBoundingClientRect().top <= innerHeight / 2) now = s.id;
  });
  if (now === lastSection) return;
  lastSection = now;
  fromRight = !fromRight;              // switch corners each time
  web.classList.remove("spray");
  void web.offsetWidth;                // restarts the animation
  web.classList.toggle("right", fromRight);
  web.classList.add("spray");
});


/* ===== Opening animation: sticky webbing pulls the page open ===== */
function buildWebs(w, h) {
  const jitter = n => Math.random() * n - n / 2;
  const line = (d, width, cls = "fibre") => `<path class="${cls}" pathLength="1" stroke-width="${width}" d="${d}"/>`;
  let art = "";
  // three ropes: [start height, end height] as fractions of the screen
  [[0, .25], [0, .52], [1, .76]].forEach(([from, to]) => {
    const y1 = from * h, y2 = to * h;
    const mx = w * .5, my = (y1 + y2) / 2 + 40;      // middle point gives the sag
    for (let i = 0; i < 4; i++)                      // thin fibres make one rope
      art += line(`M0 ${y1}Q${mx + jitter(30)} ${my + jitter(20)} ${w - 6} ${y2 + jitter(10)}`, i ? 1 : 3);
    // sticky splat where the rope hits
    for (let a = 0; a < 11; a++) {
      const angle = a * Math.PI / 5.5, r = 50 + Math.random() * 60;
      art += line(`M${w - 6} ${y2}l${Math.cos(angle) * r} ${Math.sin(angle) * r}`, 1.6, "splat");
    }
    for (const r of [24, 46])
      art += `<circle class="splat" cx="${w - 6}" cy="${y2}" r="${r}" stroke-width="1" stroke-dasharray="9 3"/>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}">${art}</svg>`;
}
const intro = document.createElement("div");
intro.className = "intro";
intro.setAttribute("aria-hidden", "true");
intro.innerHTML = [0, 1].map(() => `<div class="side"><div class="panel"></div>${buildWebs(innerWidth / 2, innerHeight)}</div>`).join("");
// Comic dialog: a quick THWIP! as the webs fire, then the big shout
intro.insertAdjacentHTML("beforeend", `<span class="thwip">THWIP!</span><div class="shout">WOOOHHHH!</div>`);
document.body.appendChild(intro);
intro.onclick = () => intro.remove();        // click to skip
setTimeout(() => intro.remove(), 2600);

/* ===== Normal round spider webs in the top section ===== */
const at = (r, i) => `${Math.round(100 + r * Math.cos(i * Math.PI / 6))} ${Math.round(100 + r * Math.sin(i * Math.PI / 6))}`;
let orb = "";
for (let i = 0; i < 12; i++) orb += `M100 100L${at(98, i)}`;          // spokes
for (let r = 18; r <= 90; r += 14) {                                  // rings
  orb += `M${at(r, 0)}`;
  for (let i = 1; i <= 12; i++) orb += `Q${at(r * .82, i - .5)} ${at(r, i)}`;
}
["one", "two"].forEach(name => $("home").insertAdjacentHTML("afterbegin",
  `<svg class="orb ${name}" viewBox="0 0 200 200" aria-hidden="true"><path pathLength="1" d="${orb}"/></svg>`));

/* ===== Walking spiders on the other sections ===== */
document.querySelectorAll("main section:not(#home)").forEach((section, i) => {
  const spider = document.createElement("span");
  spider.className = "walker" + (i % 2 ? " left" : "");   // alternate sides
  spider.textContent = "🕷️";
  spider.setAttribute("aria-hidden", "true");
  spider.style.animationDuration = 7 + (i % 3) * 2 + "s"; // different speeds
  spider.style.animationDelay = -i * 1.5 + "s";
  section.appendChild(spider);
});
