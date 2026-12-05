const DISCORD_INVITE = "https://discord.gg/sJntkJKm";
const MODRINTH_USERNAME = "KingBrezz";
const MODRINTH_API = "https://api.modrinth.com/v2";

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const menuButton = document.getElementById("mobileMenu");
const navigation = document.getElementById("navigation");
menuButton?.addEventListener("click", () => {
  const opened = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(opened));
});
navigation?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navigation.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));

document.querySelectorAll('a[href*="discord.gg"]').forEach(link => { link.href = DISCORD_INVITE; });

const grid = document.getElementById("projectGrid");
const status = document.getElementById("projectStatus");
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
}[char]));

async function loadProfile() {
  try {
    const response = await fetch(`${MODRINTH_API}/user/${encodeURIComponent(MODRINTH_USERNAME)}`);
    if (!response.ok) throw new Error("Profile unavailable");
    const profile = await response.json();
    if (profile.avatar_url) {
      document.querySelectorAll("#brandAvatar, .footer-brand .brand-avatar").forEach(img => { img.src = profile.avatar_url; });
    }
  } catch { /* Keep the official Modrinth avatar endpoint as fallback. */ }
}

function renderProjects(projects) {
  if (!Array.isArray(projects) || projects.length === 0) {
    grid.innerHTML = '<div class="loading-card">No public projects were found on this profile.</div>';
    return;
  }
  const ranked = [...projects].sort((a, b) => Number(b.downloads || 0) - Number(a.downloads || 0)).slice(0, 6);
  grid.innerHTML = ranked.map((project, index) => {
    const title = escapeHTML(project.title || "Untitled project");
    const description = escapeHTML(project.description || "No description provided.");
    const icon = project.icon_url
      ? `<img class="project-icon" src="${escapeHTML(project.icon_url)}" alt="" loading="lazy" referrerpolicy="no-referrer">`
      : '<div class="project-icon project-placeholder" aria-hidden="true">—</div>';
    const downloads = Number(project.downloads || 0).toLocaleString();
    const categories = (project.display_categories || project.categories || []).slice(0, 2).map(escapeHTML).join(" · ");
    const type = project.project_type === "plugin" ? "Plugin" : project.project_type === "mod" ? "Mod" : escapeHTML(project.project_type || "Project");
    const url = `https://modrinth.com/${encodeURIComponent(project.project_type || "project")}/${encodeURIComponent(project.slug || project.id)}`;
    return `<article class="project-card"><div class="project-rank">${String(index + 1).padStart(2, "0")}</div>${icon}<div class="project-info"><h3>${title}</h3><p>${description}</p><div class="project-meta"><span>↓ ${downloads} downloads</span><span>${type}${categories ? ` · ${categories}` : ""}</span></div><a class="project-open" href="${url}" target="_blank" rel="noopener noreferrer">View on Modrinth ↗</a></div></article>`;
  }).join("");
}

async function loadProjects() {
  try {
    const response = await fetch(`${MODRINTH_API}/user/${encodeURIComponent(MODRINTH_USERNAME)}/projects`, { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error(`Modrinth returned ${response.status}`);
    const projects = await response.json();
    renderProjects(projects.filter(item => item.project_type === "plugin" || item.project_type === "mod"));
    status.textContent = `Ranked by total downloads · Live data from Modrinth · ${MODRINTH_USERNAME}`;
  } catch {
    grid.innerHTML = '<div class="loading-card">Project data is temporarily unavailable. Open the Modrinth profile to browse all releases.</div>';
    status.innerHTML = '<a class="text-link" href="https://modrinth.com/user/KingBrezz" target="_blank" rel="noopener noreferrer">Open official Modrinth profile ↗</a>';
  }
}

loadProfile();
loadProjects();
