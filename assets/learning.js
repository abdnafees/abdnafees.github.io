// "Ask the board": turns the plain question list into buttons that replay
// each recorded answer at its recorded speed. Without JS the list just shows.
(() => {
  const qa = document.getElementById("qa");
  const face = document.getElementById("face");
  if (!qa) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const items = [...qa.children];
  let timer;

  const show = (item) => {
    clearInterval(timer);
    items.forEach((el) => {
      const on = el === item;
      el.classList.toggle("open", on);
      el.querySelector("button").setAttribute("aria-expanded", on);
      const said = el.querySelector(".said");
      said.textContent = said.dataset.full;
      el.classList.remove("talking");
    });
    face.classList.remove("talking");
    if (!item || still.matches) return;

    const said = item.querySelector(".said");
    const words = said.dataset.full.split(" ");
    const done = document.createElement("span");
    const rest = document.createElement("span");
    rest.className = "unsaid"; // hidden but holds the space, so nothing jumps
    said.replaceChildren(done, rest);
    let n = 0;
    const step = () => {
      done.textContent = words.slice(0, n).join(" ") + " ";
      rest.textContent = words.slice(n).join(" ");
      if (n++ >= words.length) {
        clearInterval(timer);
        face.classList.remove("talking");
        item.classList.remove("talking");
      }
    };
    face.classList.add("talking");
    item.classList.add("talking");
    step();
    timer = setInterval(step, (item.dataset.seconds * 1000) / words.length);
  };

  items.forEach((el, i) => {
    const dt = el.querySelector("dt");
    const dd = el.querySelector("dd");
    const said = el.querySelector(".said");
    said.dataset.full = said.textContent;
    dd.id = `answer-${i}`;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = dt.textContent;
    button.setAttribute("aria-controls", dd.id);
    button.addEventListener("click", () => show(el));
    dt.replaceChildren(button);
  });
  qa.classList.add("live");
  items[0].classList.add("open");
  items.forEach((el, i) => el.querySelector("button").setAttribute("aria-expanded", i === 0));
})();
