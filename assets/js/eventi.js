(() => {
  const calendar = document.getElementById("calendario");
  const grid = document.getElementById("calendar-grid");
  const title = document.getElementById("mese-titolo");
  const list = document.getElementById("elenco-eventi");
  if (!calendar || !grid || !title || !list) return;
  const events = new Map();
  list.querySelectorAll("[data-event-date]").forEach(item => {
    const link = item.querySelector("a");
    if (!link) return;
    const date = item.dataset.eventDate;
    if (!events.has(date)) events.set(date, []);
    events.get(date).push({ title: link.textContent, href: link.href });
  });
  const today = new Date();
  let month = new Date(today.getFullYear(), today.getMonth(), 1);
  const monthFormat = new Intl.DateTimeFormat("it-CH", { month: "long", year: "numeric" });
  const weekdays = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"];
  const key = (year, m, day) => [year, String(m + 1).padStart(2, "0"), String(day).padStart(2, "0")].join("-");
  function render() {
    const year = month.getFullYear();
    const m = month.getMonth();
    title.textContent = monthFormat.format(month);
    const offset = (month.getDay() + 6) % 7;
    const count = new Date(year, m + 1, 0).getDate();
    const table = document.createElement("table");
    table.setAttribute("aria-label", title.textContent);
    const head = table.createTHead().insertRow();
    weekdays.forEach(day => {
      const th = document.createElement("th");
      th.scope = "col";
      th.textContent = day;
      head.appendChild(th);
    });
    const body = table.createTBody();
    for (let i = 0; i < Math.ceil((offset + count) / 7) * 7; i++) {
      if (i % 7 === 0) body.insertRow();
      const cell = body.lastElementChild.insertCell();
      const day = i - offset + 1;
      if (day < 1 || day > count) continue;
      const date = key(year, m, day);
      const number = document.createElement("span");
      number.className = "day-number";
      number.textContent = day;
      cell.appendChild(number);
      if (date === key(today.getFullYear(), today.getMonth(), today.getDate())) cell.classList.add("today");
      if (events.has(date)) {
        cell.classList.add("has-event");
        events.get(date).forEach(event => {
          const link = document.createElement("a");
          link.href = event.href;
          link.textContent = event.title;
          cell.appendChild(link);
        });
      }
    }
    grid.replaceChildren(table);
  }
  document.getElementById("mese-prima").addEventListener("click", () => {
    month = new Date(month.getFullYear(), month.getMonth() - 1, 1);
    render();
  });
  document.getElementById("mese-dopo").addEventListener("click", () => {
    month = new Date(month.getFullYear(), month.getMonth() + 1, 1);
    render();
  });
  render();
  calendar.hidden = false;
})();
