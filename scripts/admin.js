const ENTRY_KEY = "tourEntries";

function getEntries() {
  try {
    return JSON.parse(localStorage.getItem(ENTRY_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveEntries(list) {
  localStorage.setItem(ENTRY_KEY, JSON.stringify(list));
}

function renderEntries(entries, term = "") {
  const tbody = document.getElementById("entriesBody");
  if (!tbody) return;
  if (!entries.length) {
    tbody.innerHTML = `<tr><td colspan="8" class="empty-state">Nu există înscrieri salvate încă.</td></tr>`;
    return;
  }

  const normalized = term.toLowerCase();
  const filtered = entries.filter((entry) => {
    if (!normalized) return true;
    return (
      entry.nume?.toLowerCase().includes(normalized) ||
      entry.prenume?.toLowerCase().includes(normalized) ||
      entry.email?.toLowerCase().includes(normalized)
    );
  });

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="8" class="empty-state">Nicio potrivire pentru "${term}".</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map(
      (entry) => `
        <tr>
          <td>${entry.prenume || ""} ${entry.nume || ""}</td>
          <td>${entry.email || "-"}</td>
          <td>${entry.telefon || "-"}</td>
          <td>${entry.data || "-"}</td>
          <td>${entry.persoane || "-"}</td>
          <td><span class="status">${entry.tip || "-"}</span></td>
          <td>${entry.mesaj || "—"}</td>
          <td><button class="btn ghost delete-entry" data-id="${entry.id}">Șterge</button></td>
        </tr>
      `
    )
    .join("");
}

function deleteEntry(id) {
  const entries = getEntries().filter((entry) => entry.id !== id);
  saveEntries(entries);
  return entries;
}

function clearAll() {
  localStorage.removeItem(ENTRY_KEY);
}

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const clearAllBtn = document.getElementById("clearAllBtn");
  const refreshBtn = document.getElementById("refreshBtn");
  let entries = getEntries();

  renderEntries(entries);

  searchInput?.addEventListener("input", (e) => {
    const term = e.target.value;
    renderEntries(entries, term);
  });

  clearAllBtn?.addEventListener("click", () => {
    clearAll();
    entries = [];
    renderEntries(entries);
  });

  refreshBtn?.addEventListener("click", () => {
    entries = getEntries();
    renderEntries(entries, searchInput?.value || "");
  });

  const table = document.querySelector("table");
  table?.addEventListener("click", (e) => {
    const target = e.target;
    if (target && target.classList.contains("delete-entry")) {
      const id = target.dataset.id;
      entries = deleteEntry(id);
      renderEntries(entries, searchInput?.value || "");
    }
  });
});
