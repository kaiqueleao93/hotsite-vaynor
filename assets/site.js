const menus = document.querySelectorAll("header details");
function closeMenus(event) {
  for (const menu of menus) {
    if (
      menu.open &&
      (!menu.contains(event.target) ||
        (event.type === "click" && event.target.closest("a")))
    ) {
      menu.open = false;
    }
  }
}
document.addEventListener("click", closeMenus);
document.addEventListener("focusin", closeMenus);
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  for (const menu of menus) {
    if (menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  }
});
