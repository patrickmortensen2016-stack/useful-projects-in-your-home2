const $ = (id) => document.getElementById(id);
let projects = [];
let filtered = [];
let selected = null;

const pad = (number) => number.toString().padStart(4, "0");
const query = (value) => new URLSearchParams({ q: value }).toString();

function googleLink(project) {
  return "https://www.google.com/search?" + query(`${project.design} using ${project.source} recycled electronics`);
}

function githubLink(project) {
  return "https://github.com/search?" + query(`${project.design} ${project.parts} ESP32 OR Pico`) + "&type=repositories";
}

function instructablesLink(project) {
  return "https://www.instructables.com/search/?" + query(`${project.design} recycled electronics`);
}

function showWelcome() {
  $("detail").textContent = `WELCOME TO YOUR RECYCLING WORKBENCH

Find electronics inside everyday objects.

Browse 1000 generated project variations.

Choose an object to see:

- Recovered component ideas
- Suggested project
- Recycled enclosure
- Optional microcontroller
- Online tutorial searches
- GitHub code searches

Select a project from the database.`;
}

function showProjects(items) {
  filtered = items;
  $("results").innerHTML = "";
  $("counter").textContent = `${items.length} PROJECTS FOUND`;

  if (!items.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "NO MATCHING PROJECTS FOUND";
    $("results").appendChild(empty);
  }

  items.forEach((project) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "project" + (selected?.id === project.id ? " active" : "");
    button.textContent = `${pad(project.id)} | ${project.name}`;
    button.addEventListener("click", () => {
      selected = project;
      showProjects(filtered);
      showDetail(project);
    });
    $("results").appendChild(button);
  });

  showWelcome();
}

function showDetail(project) {
  $("detail").textContent = `
PROJECT #${pad(project.id)}

${project.name}

=====================================

OBJECT TO RECYCLE:
${project.source}

POSSIBLE COMPONENT:
${project.parts}

POSSIBLE USE:
${project.use}

PROJECT DESIGN:
${project.design}

ENCLOSURE IDEA:
${project.enclosure}

OPTIONAL CONTROLLER:
${project.board}

DIFFICULTY:
${project.difficulty}

=====================================

BUILD PLAN:

1. Find the original object.

2. Identify the component you want to reuse.

3. Only use intact, low-voltage components
   that have been safely prepared.

4. Plan how the recovered component will
   fit into your new project.

5. Choose a suitable recycled enclosure.

6. Check the component's voltage and
   connection requirements.

7. Test the finished project using a
   suitable low-voltage power source.

=====================================

ONLINE PROJECT LINKS:

Press GOOGLE TUTORIALS to search for builds.

Press GITHUB CODE to find programming examples.

Press INSTRUCTABLES to find DIY guides.

IMPORTANT:
These are generated project ideas, not verified
instructions for every recovered component.
Check component compatibility before building.
`;
}

function searchProjects() {
  const search = $("search").value.toLowerCase().trim();
  const source = $("source").value;
  const level = $("difficulty").value;

  const results = projects.filter((project) => {
    const searchable = [project.name, project.source, project.parts, project.design, project.use]
      .join(" ")
      .toLowerCase();
    return (
      (!search || searchable.includes(search)) &&
      (source === "All Objects" || project.source === source) &&
      (level === "All Levels" || project.difficulty === level)
    );
  });

  showProjects(results);
}

function reset() {
  $("search").value = "";
  $("source").value = "All Objects";
  $("difficulty").value = "All Levels";
  selected = null;
  showProjects(projects);
}

function openSelected(linkBuilder) {
  if (!selected) {
    window.alert("Choose a project first.");
    return;
  }
  window.open(linkBuilder(selected), "_blank", "noopener,noreferrer");
}

function start() {
  try {
    projects = JSON.parse($("project-data").textContent);
  } catch (error) {
    $("counter").textContent = "DATABASE COULD NOT LOAD";
    $("detail").textContent = "The built-in project database could not be read. Reload index.html to try again.";
    return;
  }

  const sources = [...new Set(projects.map((project) => project.source))];
  sources.forEach((source) => {
    const option = document.createElement("option");
    option.value = source;
    option.textContent = source;
    $("source").appendChild(option);
  });

  showProjects(projects);
}

$("searchBtn").addEventListener("click", searchProjects);
$("resetBtn").addEventListener("click", reset);
$("search").addEventListener("keydown", (event) => {
  if (event.key === "Enter") searchProjects();
});
$("googleBtn").addEventListener("click", () => openSelected(googleLink));
$("githubBtn").addEventListener("click", () => openSelected(githubLink));
$("instructablesBtn").addEventListener("click", () => openSelected(instructablesLink));
$("websitesBtn").addEventListener("click", () => {
  [
    "https://www.instructables.com/",
    "https://github.com/topics/esp32-projects",
    "https://github.com/topics/micropython",
    "https://randomnerdtutorials.com/",
  ].forEach((url) => window.open(url, "_blank", "noopener,noreferrer"));
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

start();

