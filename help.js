const helpMenus = [...document.querySelectorAll(".help-menu")];

helpMenus.forEach((menu) => {
  menu.addEventListener("keydown", (event) => {
    event.stopPropagation();
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });
});

document.addEventListener("pointerdown", (event) => {
  helpMenus.forEach((menu) => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
});
