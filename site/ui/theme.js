try {
  document.documentElement.dataset.theme = localStorage.getItem("marketplace-catalog-theme") === "light" ? "light" : "dark";
} catch {
  document.documentElement.dataset.theme = "dark";
}
