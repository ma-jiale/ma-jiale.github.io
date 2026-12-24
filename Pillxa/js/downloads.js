// Edit only this block for a new release. Leave unavailable packages blank.
const release = {
  version: "0.10.1",
  windowsSetup: "",
  windowsPortable: "",
  androidArm64: "",
  androidArmv7: "",
  androidX64: "",
};

const version = document.getElementById("release-version");
if (release.version) {
  version.textContent = "版本 " + release.version;
  version.hidden = false;
}

// Keep the default unavailable label until a file address is supplied.
document.querySelectorAll("[data-package]").forEach((link) => {
  const url = (release[link.dataset.package] || "").trim();
  if (!url) return;

  const name = link.closest("li").querySelector("strong").textContent;
  link.href = url;
  link.download = "";
  link.textContent = "下载";
  link.setAttribute("aria-label", "下载 " + name);
  link.removeAttribute("aria-disabled");
});
