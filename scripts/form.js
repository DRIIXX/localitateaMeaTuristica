const ENTRY_KEY = "tourEntries";
const NAME_KEY = "lastVisitorName";

function readEntries() {
  try {
    return JSON.parse(localStorage.getItem(ENTRY_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function writeEntries(entries) {
  localStorage.setItem(ENTRY_KEY, JSON.stringify(entries));
}

function setNote(message, isError = false) {
  const note = document.getElementById("form-note");
  if (!note) return;
  note.textContent = message;
  note.style.color = isError ? "#f05d5e" : "var(--muted)";
}

function validate(data) {
  const requiredFields = ["nume", "prenume", "email", "telefon", "data", "persoane", "tip"];
  const missing = requiredFields.filter((field) => !data[field]);
  if (missing.length) {
    setNote("Completează toate câmpurile obligatorii.", true);
    return false;
  }

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);
  if (!emailValid) {
    setNote("Introdu un email valid.", true);
    return false;
  }

  if (data.telefon.replace(/\\D/g, "").length < 9) {
    setNote("Introdu un număr de telefon valid.", true);
    return false;
  }

  return true;
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("tour-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const entry = {
      id: Date.now().toString(),
      nume: formData.get("nume")?.trim(),
      prenume: formData.get("prenume")?.trim(),
      email: formData.get("email")?.trim(),
      telefon: formData.get("telefon")?.trim(),
      data: formData.get("data"),
      persoane: formData.get("persoane"),
      tip: formData.get("tip"),
      mesaj: formData.get("mesaj")?.trim(),
    };

    if (!validate(entry)) return;

    const entries = readEntries();
    entries.push(entry);
    writeEntries(entries);
    localStorage.setItem(NAME_KEY, entry.prenume || entry.nume || "explorator");
    setNote("Înscriere salvată! O poți vedea în pagina Admin.");
    form.reset();
  });
});
