(() => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const EMAIL = "alyousfbashar@gmail.com";
  const about = { role: "Backend Laravel Developer", studying: "Software Engineering, Syrian Virtual University (third year)", training: "Darrebni, 5-month back-end programme", contest: "SVUCPC, represented the university twice" };
  const skills = { backend: ["PHP", "Laravel", "Eloquent", "Sanctum", "Reverb (WebSockets)", "Queues", "OOP", "MVC", "REST APIs", "RBAC"], databases: ["MySQL", "PostgreSQL", "PostGIS", "Redis", "Database design"], testing: ["PHPUnit", "Pest", "Postman", "Scramble"], tools: ["Git", "GitHub", "Docker", "Linux", "Bash scripting", "Server deployment", "Clean Code"], frontend: ["Livewire", "Blade", "Tailwind CSS", "Leaflet"], languages: ["PHP", "JavaScript", "C++", "C#"] };
  const experience = [{ title: "Back-end Development Trainee", org: "Darrebni", period: "Aug 2024 - Jan 2025", note: "Recommended by the Founder and CEO" }, { title: "Competitive programming", org: "Codeforces / SVUCPC", period: "SVUCPC 2023 and 2024", note: "730+ Codeforces problems solved" }, { title: "B.Sc. Informatics Engineering", org: "Syrian Virtual University", period: "Oct 2022 - expected 2029" }];
  const projects = () => PROJECTS.map(p => ({ name: p.name, stack: p.tech, repo: p.url }));

  /* 2. Clickable routes show a JSON response */
  const payload = key => ({
    about: { status: 200, data: about }, projects: { status: 200, data: projects() },
    experience: { status: 200, data: experience }, skills: { status: 200, data: skills },
    contact: { status: 202, message: "Accepted. Email me at " + EMAIL }
  }[key]);
  document.querySelectorAll(".routes a").forEach(a => {
    const href = a.getAttribute("href"); if (href.endsWith(".html")) return;
    a.setAttribute("aria-expanded", "false");
    a.addEventListener("click", e => {
      e.preventDefault();
      const li = a.parentElement, old = li.querySelector(".resp");
      if (old) { old.remove(); a.setAttribute("aria-expanded", "false"); return; }
      const box = document.createElement("div"); box.className = "resp";
      box.innerHTML = `<pre>${esc(JSON.stringify(payload(href.slice(1)), null, 2))}</pre><a href="${href}">Go to section</a>`;
      li.appendChild(box); a.setAttribute("aria-expanded", "true");
    });
  });

  /* 1. Terminal */
  const out = $("out"), input = $("cmd"), hist = []; let hi = 0;
  const line = (html, cls = "") => { const d = document.createElement("div"); if (cls) d.className = cls; d.innerHTML = html; out.appendChild(d); out.scrollTop = out.scrollHeight; };
  const cmds = {
    help: () => ["Commands:", "  about       who I am", "  projects    what I built", "  skills      tools I use", "  experience  training and contests", "  contact     how to reach me", "  cv          open my CV", "  theme       switch light or dark", "  clear       empty the terminal"],
    about: () => Object.entries(about).map(([k, v]) => `${k.padEnd(9)} ${esc(v)}`),
    projects: () => PROJECTS.flatMap(p => [`<b>${esc(p.name)}</b>  ${esc(p.tech.join(", "))}`, `  <a href="${p.url}" target="_blank" rel="noopener">${esc(p.url)}</a>`]),
    skills: () => Object.entries(skills).map(([k, v]) => `${k.padEnd(10)} ${esc(v.join(", "))}`),
    experience: () => experience.map(x => `${esc(x.title)}, ${esc(x.org)} (${esc(x.period)})`),
    contact: () => [`email  <a href="mailto:${EMAIL}">${EMAIL}</a>`, `github <a href="https://github.com/Bashar747" target="_blank" rel="noopener">github.com/Bashar747</a>`, `linkedin <a href="https://www.linkedin.com/in/bashar-alyousf" target="_blank" rel="noopener">linkedin.com/in/bashar-alyousf</a>`],
    cv: () => [`<a href="assets/Bashar_Alyousf_Laravel_Developer_CV.pdf" target="_blank" rel="noopener">assets/Bashar_Alyousf_Laravel_Developer_CV.pdf</a>`],
    theme: () => { $("theme").click(); return ["Theme switched."]; },
    clear: () => { out.innerHTML = ""; return []; }
  };
  function run(raw) {
    const c = raw.trim().toLowerCase(); if (!c) return;
    hist.push(c); hi = hist.length;
    line(`<span class="cmd">$ ${esc(c)}</span>`);
    if (cmds[c]) cmds[c]().forEach(l => line(l));
    else line(`command not found: ${esc(c)}. Type <b>help</b> to list commands.`, "dim");
  }
  line("Type <b>help</b> to list commands.", "dim");
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") { run(input.value); input.value = ""; }
    else if (e.key === "ArrowUp" && hist.length) { e.preventDefault(); hi = Math.max(0, hi - 1); input.value = hist[hi]; }
    else if (e.key === "ArrowDown") { e.preventDefault(); hi = Math.min(hist.length, hi + 1); input.value = hist[hi] || ""; }
  });
  $("term").addEventListener("click", e => { if (!e.target.closest("a")) input.focus(); });
  $("sugg").innerHTML = ["help", "about", "projects", "skills", "contact"].map(c => `<button type="button" class="chip" data-c="${c}">${c}</button>`).join("");
  $("sugg").addEventListener("click", e => { const b = e.target.closest("button"); if (b) run(b.dataset.c); });

  /* 5. Copy email */
  const copy = $("copy");
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(EMAIL); }
    catch (e) { const t = document.createElement("textarea"); t.value = EMAIL; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); }
    copy.textContent = "Copied"; $("copied").textContent = "Email copied to clipboard";
    setTimeout(() => { copy.textContent = "Copy email"; $("copied").textContent = ""; }, 1800);
  });
})();
