// To publish a release, set the version and paste each file link below.
// Leave a link empty ("") to keep that package unavailable.
// For a local installer, windowsSetup could be "files/windows-amd64-setup.exe".
const release = {
  version: "0.10.1",
  windowsSetup: "",
  windowsPortable: "",
  androidArm64: "",
  androidArmv7: "",
  androidX64: "",
};

// The version label in download.html stays hidden when the version is blank.
const version = document.getElementById("release-version");
if (release.version) {
  version.textContent = "版本 " + release.version;
  version.hidden = false;
}

// Each package row in download.html has one <a> with a data-package attribute.
// forEach runs the code below once for each of these links.
document.querySelectorAll("[data-package]").forEach((link) => {
  // For data-package="windowsSetup", link.dataset.package is "windowsSetup".
  // Look up release.windowsSetup. If the field is missing, || "" supplies
  // an empty string. trim() removes spaces around the file address.
  const url = (release[link.dataset.package] || "").trim();

  // An empty URL skips just this row. The next package still gets checked.
  if (!url) return;

  // Find the row that contains this link, then read its name from <strong>.
  const name = link.closest("li").querySelector("strong").textContent;

  // Point the link at the file. An empty download attribute asks the
  // browser to download it and choose the file name.
  link.href = url;
  link.download = "";
  link.textContent = "下载";

  // Include the package name so screen readers can tell the links apart.
  link.setAttribute("aria-label", "下载 " + name);
  link.removeAttribute("aria-disabled");
});
