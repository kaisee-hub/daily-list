"use strict";
let tasks = [];
try {
  const saved = JSON.parse(localStorage.getItem("daily-list"));
  if (Array.isArray(saved))
    tasks = saved.filter(
      (t) => typeof t.text === "string" && typeof t.done === "boolean",
    );
} catch {}
function render() {
  try {
    localStorage.setItem("daily-list", JSON.stringify(tasks));
  } catch {}
  const list = document.querySelector("#list");
  list.replaceChildren();
  tasks.forEach((task, i) => {
    const li = document.createElement("li"),
      label = document.createElement("label"),
      box = document.createElement("input"),
      remove = document.createElement("button");
    box.type = "checkbox";
    box.checked = task.done;
    box.addEventListener("change", () => {
      task.done = box.checked;
      render();
    });
    label.append(box, document.createTextNode(" " + task.text));
    if (task.done) label.style.textDecoration = "line-through";
    remove.textContent = "Delete";
    remove.className = "secondary";
    remove.setAttribute("aria-label", "Delete " + task.text);
    remove.addEventListener("click", () => {
      tasks.splice(i, 1);
      render();
    });
    li.append(label, remove);
    list.append(li);
  });
  document.querySelector("#status").textContent = tasks.length
    ? tasks.filter((t) => !t.done).length + " tasks left."
    : "Nothing here yet. Add your first task.";
}
document.querySelector("#form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#task");
  if (!input.value.trim()) return;
  tasks.push({ text: input.value.trim(), done: false });
  input.value = "";
  render();
  input.focus();
});
document.querySelector("#clear").addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.done);
  render();
});
render();
