document.getElementById("year").textContent = new Date().getFullYear();

/*
  Optional:
  If you later want the version label to update automatically from GitHub Releases,
  you can replace this static value with a GitHub API request.
*/
const currentVersion = "v1.0.0";
document.getElementById("versionLabel").textContent = currentVersion;
