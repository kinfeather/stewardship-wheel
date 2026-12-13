/* The Wheel FAQ and the 404 page: links to other Seventh Campus sites take
   their address from the core (<a data-project="trailway">), and the
   footer every page here shares. */
import { PROJECTS } from "./seventhcampus-core.js";
import { renderFoot } from "./wheel-text.js";

document.querySelectorAll("a[data-project]").forEach(a => {
  const p = PROJECTS[a.dataset.project];
  if (p) a.href = p.url;
});
renderFoot();
