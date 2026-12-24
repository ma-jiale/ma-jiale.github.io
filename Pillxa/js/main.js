// Native details elements handle opening and switching menus.
const navigation = document.querySelector(".navigation");

function closeMenu(restoreFocus = false) {
  const menu = navigation.querySelector("details[open]");
  if (!menu) return;

  menu.open = false;
  if (restoreFocus) menu.querySelector("summary").focus();
}

function closeMenuOutsideNavigation(event) {
  if (!navigation.contains(event.target)) closeMenu();
}

document.addEventListener("click", closeMenuOutsideNavigation);
document.addEventListener("focusin", closeMenuOutsideNavigation);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu(true);
});

window.addEventListener("scroll", () => closeMenu());

// Browsers can restore an open menu from the page cache.
window.addEventListener("pageshow", () => closeMenu());

// The product dialog belongs to the homepage.
const learnMore = document.querySelector("button.learn-more");
const productDetails = document.getElementById("product-details");
if (learnMore && productDetails) {
  learnMore.addEventListener("click", () => productDetails.showModal());
}
