// Initial interface behavior. Analysis features will be added in later milestones.

const teamFileInput = document.querySelector("#team-file");
const fileStatus = document.querySelector("#file-status");

teamFileInput.addEventListener("change", async () => {
  const file = teamFileInput.files?.[0];
  if (!file) {
    fileStatus.textContent = "No file selected.";
    return;
  }

  if (!file.name.toLowerCase().endsWith(".json")) {
    fileStatus.textContent = "Please choose a JSON save file.";
    return;
  }

  try {
    const text = await file.text();
    const data = JSON.parse(text);
    const teamCount = Array.isArray(data?.teams?.list) ? data.teams.list.length : null;

    fileStatus.textContent = teamCount === null
      ? `Loaded ${file.name}; its structure will be checked when the importer is implemented.`
      : `Valid JSON selected: ${file.name} (${teamCount} saved teams found).`;
  } catch {
    fileStatus.textContent = "That file could not be read as valid JSON.";
  }
});
