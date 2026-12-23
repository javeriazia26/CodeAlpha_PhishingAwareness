const sampleEvents = [
  ["demo_amir", "PK", "203.0.113.10", 10, "Allowed"],
  ["demo_sara", "PK", "203.0.113.24", 25, "Allowed"],
  ["demo_amir", "DE", "198.51.100.7",  45, "Verify"],
  ["demo_lee",  "US", "198.51.100.52", 20, "Allowed"],
  ["demo_sara", "NL", "192.0.2.33",    72, "Review"],
  ["demo_lee",  "BR", "192.0.2.90",    92, "Blocked"],
];

const statusStyle = (score) => {
  if (score < 30) return { bar: "var(--ok-bar)",   badge: "badge-ok" };
  if (score < 80) return { bar: "var(--warn-bar)", badge: "badge-med" };
  return           { bar: "var(--bad-bar)",  badge: "badge-bad" };
};

const tbody = document.querySelector("#events tbody");
const barsEl = document.getElementById("bars");
const labelsEl = document.getElementById("bar-labels");

for (const [user, country, ip, risk, result] of sampleEvents) {
  const { bar: barColor, badge: badgeClass } = statusStyle(risk);

  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${user}</td>
    <td>${country}</td>
    <td>${ip}</td>
    <td>${risk}</td>
    <td><span class="badge ${badgeClass}">${result}</span></td>
  `;
  tbody.appendChild(tr);

  const col = document.createElement("div");
  col.className = "bar-col";
  col.innerHTML = `
    <span class="bar-val">${risk}</span>
    <div class="bar-fill" style="height:${Math.max(risk, 4)}%;background:${barColor}" title="${user} (${country}): ${risk}"></div>
  `;
  barsEl.appendChild(col);

  const lbl = document.createElement("span");
  lbl.textContent = `${user} · ${country}`;
  lbl.title = `${user} (${country})`;
  labelsEl.appendChild(lbl);
}