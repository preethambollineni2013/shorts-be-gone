const toggle = document.getElementById("toggle");
chrome.storage.sync.get({ enabled: true }, (d) => (toggle.checked = d.enabled));
toggle.addEventListener("change", () => chrome.storage.sync.set({ enabled: toggle.checked }));