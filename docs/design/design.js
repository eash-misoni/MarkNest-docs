"use strict";
for (const input of document.querySelectorAll("[data-filter]")) {
  const scope = input.closest("aside") || input.closest("main");
  if (!scope) continue;
  const items = Array.from(scope.querySelectorAll("[data-sheet]"));
  const update = () => {
    const query = input.value.normalize("NFKC").trim().toLocaleLowerCase();
    for (const item of items) {
      item.hidden = !item.textContent.normalize("NFKC").toLocaleLowerCase().includes(query);
    }
  };
  input.addEventListener("input", update);
  update();
}
