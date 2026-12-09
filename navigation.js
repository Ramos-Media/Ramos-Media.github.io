// Keep the two navigation sections mutually exclusive, including in browsers
// that do not yet support grouped details elements.
document.querySelectorAll(".nav-dropdown").forEach((dropdown) => {
  dropdown.addEventListener("toggle", () => {
    if (!dropdown.open) return;
    const navigation = dropdown.closest("nav");
    if (!navigation) return;
    navigation.querySelectorAll(".nav-dropdown").forEach((other) => {
      if (other !== dropdown) other.open = false;
    });
  });
});
