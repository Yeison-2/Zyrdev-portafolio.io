try {
  document.documentElement.dataset.motion =
    localStorage.getItem("zyrdev-motion") === "off" ? "off" : "on";
} catch {
  document.documentElement.dataset.motion = "on";
}
