// Both pages use this script to close menus. Only the homepage has an A1 dialog.

// Click a <summary> title to open or close its <details> menu.
// The shared name="navigation" lets the browser keep just one menu open.
const navigation = document.querySelector(".navigation");

function closeMenu(restoreFocus = false) {
  // Only the open menu has the "open" attribute. Stop if all menus are closed.
  const menu = navigation.querySelector("details[open]");
  if (!menu) return;

  menu.open = false;

  // By default, leave focus where the visitor clicked. Escape is the one
  // case where focus should go back to the menu title.
  if (restoreFocus) menu.querySelector("summary").focus();
}

function closeMenuOutsideNavigation(event) {
  // event.target is the item the visitor clicked or moved focus to.
  // Keep the menu open while they are still inside the navigation bar.
  if (!navigation.contains(event.target)) closeMenu();
}

// Run the same check for clicks and for changes in focus, such as pressing Tab.
document.addEventListener("click", closeMenuOutsideNavigation);
document.addEventListener("focusin", closeMenuOutsideNavigation);

document.addEventListener("keydown", (event) => {
  // With focus back on the title, pressing Enter opens the menu again.
  if (event.key === "Escape") closeMenu(true);
});

// Close the menu when the visitor scrolls the page.
window.addEventListener("scroll", () => closeMenu());

// The Back button can bring back a page with its menu still open.
// pageshow runs when the browser displays that page again.
window.addEventListener("pageshow", () => closeMenu());

// Check for both the button and the <dialog> before connecting them.
const learnMore = document.querySelector("button.learn-more");
const productDetails = document.getElementById("product-details");
if (learnMore && productDetails) {
  // Open the dialog on click. The browser handles the close button and Escape.
  learnMore.addEventListener("click", () => productDetails.showModal());
}
