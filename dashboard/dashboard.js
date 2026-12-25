// Demonstration metrics only. Replace with real platform exports for live reporting.
const budget = [
  {label:"Instagram/Facebook",value:14000,max:14000},
  {label:"YouTube",value:5000,max:14000},
  {label:"Google Search",value:5000,max:14000},
  {label:"LinkedIn",value:1000,max:14000}
];
const funnel = [
  {label:"Impressions",value:250000,max:250000},
  {label:"Reach",value:150000,max:250000},
  {label:"Video views",value:60000,max:250000},
  {label:"Clicks",value:3000,max:250000},
  {label:"Landing visits",value:2400,max:250000}
];
function renderBars(targetId, rows, currency=false) {
  const root = document.getElementById(targetId);
  if (!root) return;
  root.replaceChildren();
  rows.forEach(({label,value,max}) => {
    const row = document.createElement("div");
    row.className = "bar-row";
    const name = document.createElement("span");
    name.textContent = label;
    const track = document.createElement("div");
    track.className = "track";
    const fill = document.createElement("div");
    fill.className = "fill";
    fill.style.width = Math.max(1, value / max * 100) + "%";
    track.append(fill);
    const amount = document.createElement("span");
    amount.className = "value";
    amount.textContent = currency ? "₹" + value.toLocaleString("en-IN") : value.toLocaleString("en-IN");
    row.append(name, track, amount);
    root.append(row);
  });
}
renderBars("budgetChart", budget, true);
renderBars("funnelChart", funnel);