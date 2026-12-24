// Each menu opens with its native summary button.
const navigation = document.querySelector(".navigation");

function closeMenu(restoreFocus = false) {
  const menu = navigation.querySelector("details[open]");
  if (!menu) return;

  menu.open = false;
  if (restoreFocus) menu.querySelector("summary").focus();
}

document.addEventListener("click", (event) => {
  if (!navigation.contains(event.target)) closeMenu();
});

document.addEventListener("focusin", (event) => {
  if (!navigation.contains(event.target)) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu(true);
});

// Dismiss the menu on page scroll without hiding the scrollbar or shifting the layout.
window.addEventListener("scroll", () => closeMenu());

// Browsers can restore an open disclosure when navigating back.
window.addEventListener("pageshow", () => closeMenu());

// The notice is only needed until a product page is available.
const learnMore = document.querySelector("button.learn-more");
const productDetails = document.getElementById("product-details");
if (learnMore && productDetails) {
  learnMore.addEventListener("click", () => productDetails.showModal());
}
