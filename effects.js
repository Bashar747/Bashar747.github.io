(() => {
  // Stagger the hero route list once on load
  document.querySelectorAll(".routes li").forEach((el, i) => { el.style.setProperty("--i", i); el.classList.add("in"); });
  // Highlight the nav link of the section in view
  const links = [...document.querySelectorAll('.nav nav a[href^="#"]')];
  if (!links.length) return;
  const so = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => so.observe(s));
})();
