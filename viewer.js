import {
  START_YEAR,
  END_YEAR,
  ANNUAL_BUDGET,
  indicators,
  conditions,
  ministries,
  formations,
  DEFAULT_FORMATION_ID,
  policies
} from "./data.js";

import {
  clamp,
  annualPolicyCost,
  conditionValueAtYear,
  potentialIndicatorValue,
  achievedIndicatorValue,
  scenarioSummary
} from "./engine.js";

import {
  overallTeamMultiplier,
  policyTeamEffectiveness,
  policyCoverageLabel,
  validateFormation,
  ministryById,
  substituteMinistries
} from "./team.js";

const selectedPolicies = new Set(["justice_reform", "education"]);
let activeFormationId = DEFAULT_FORMATION_ID;
let formation = { ...formations[activeFormationId].defaultFormation };

function formatScore(value) {
  return Math.round(clamp(value));
}

function renderPolicies() {
  const list = document.getElementById("policyList");
  list.innerHTML = "";

  for (const policy of policies) {
    const label = document.createElement("label");
    label.className = "policy-card";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = selectedPolicies.has(policy.id);
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) selectedPolicies.add(policy.id);
      else selectedPolicies.delete(policy.id);
      renderAll();
    });

    const text = document.createElement("div");
    text.innerHTML = `
      <div class="policy-name">${policy.name}</div>
      <div class="policy-meta">${policy.description}</div>
    `;

    const cost = document.createElement("div");
    cost.className = "cost";
    cost.textContent = `€${policy.annualCost}m`;

    label.append(checkbox, text, cost);
    list.append(label);
  }
}

function renderConditions() {
  const list = document.getElementById("conditionList");
  list.innerHTML = "";

  for (const [key, condition] of Object.entries(conditions)) {
    const wrapper = document.createElement("div");
    wrapper.className = "condition";

    const head = document.createElement("div");
    head.className = "condition-head";
    head.innerHTML = `
      <strong>${condition.label}</strong>
      <span id="${key}Value">${condition.value}</span>
    `;

    const input = document.createElement("input");
    input.type = "range";
    input.min = "0";
    input.max = "100";
    input.step = "1";
    input.value = condition.value;
    input.addEventListener("input", () => {
      condition.value = Number(input.value);
      document.getElementById(`${key}Value`).textContent = input.value;
      renderResults();
    });

    wrapper.append(head, input);
    list.append(wrapper);
  }
}


function renderFormationSelector() {
  const select = document.getElementById("formationSelect");
  select.innerHTML = "";

  for (const formationOption of Object.values(formations)) {
    const option = document.createElement("option");
    option.value = formationOption.id;
    option.textContent = formationOption.name;
    option.selected = formationOption.id === activeFormationId;
    select.append(option);
  }

  select.onchange = () => {
    activeFormationId = select.value;
    formation = { ...formations[activeFormationId].defaultFormation };
    renderAll();
  };

  document.getElementById("formationDescription").textContent =
    formations[activeFormationId].description;
}

function renderSubstitutes() {
  const substitutes = substituteMinistries(formation);

  document.getElementById("substituteCount").textContent =
    `${substitutes.length} waiting`;

  document.getElementById("substitutesList").innerHTML = substitutes
    .map(
      ministry => `
        <div class="substitute-chip">
          <strong>${ministry.name}</strong>
          <span>Capacity ${ministry.capacity}</span>
        </div>
      `
    )
    .join("");
}

function renderFormation() {
  const field = document.getElementById("footballField");
  field.innerHTML = "";

  const slots = formations[activeFormationId].slots;

  for (const slot of slots) {
    const wrapper = document.createElement("div");
    wrapper.className = `player-slot role-${slot.role}`;
    wrapper.style.left = `${slot.x}%`;
    wrapper.style.top = `${slot.y}%`;

    const label = document.createElement("span");
    label.className = "slot-role";
    label.textContent = slot.label;

    const select = document.createElement("select");
    select.setAttribute("aria-label", slot.label);

    const emptyOption = document.createElement("option");
    emptyOption.value = "";
    emptyOption.textContent = "Empty";
    select.append(emptyOption);

    for (const ministry of ministries) {
      const option = document.createElement("option");
      option.value = ministry.id;
      option.textContent = ministry.name;
      option.selected = formation[slot.id] === ministry.id;
      select.append(option);
    }

    select.addEventListener("change", () => {
      formation[slot.id] = select.value || null;
      renderAll();
    });

    wrapper.append(label, select);
    field.append(wrapper);
  }

  renderFormationStatus();
}

function renderFormationStatus() {
  const validation = validateFormation(formation);
  const status = document.getElementById("formationStatus");

  if (validation.isValid) {
    status.innerHTML = `<span class="badge">Valid starting eleven</span>`;
    return;
  }

  const names = validation.duplicates
    .map(id => ministryById(id)?.name || id)
    .join(", ");

  status.innerHTML = `
    <span class="badge danger">
      Duplicate ministry assignment: ${names}
    </span>
  `;
}

function renderCoverage() {
  const container = document.getElementById("coverageList");
  const selected = policies.filter(policy => selectedPolicies.has(policy.id));

  if (!selected.length) {
    container.innerHTML = `<p class="small">Select policies to see ministry coverage.</p>`;
    return;
  }

  container.innerHTML = selected.map(policy => {
    const effectiveness = policyTeamEffectiveness(activeFormationId, formation, policy);
    const label = policyCoverageLabel(effectiveness);

    return `
      <div class="coverage-row">
        <div>
          <strong>${policy.name}</strong>
          <div class="small">
            Main: ${ministryById(policy.mainMinistry)?.name || policy.mainMinistry}
          </div>
        </div>
        <div class="coverage-score">
          <span>${Math.round(effectiveness * 100)}%</span>
          <span class="badge ${effectiveness < 0.5 ? "danger" : effectiveness < 0.7 ? "warn" : ""}">
            ${label}
          </span>
        </div>
      </div>
    `;
  }).join("");
}

function renderBudget() {
  const cost = annualPolicyCost(selectedPolicies);
  const fill = document.getElementById("budgetFill");
  const ratio = Math.min(100, (cost / ANNUAL_BUDGET) * 100);

  document.getElementById("annualCost").textContent = `€${cost}m`;
  document.getElementById("budgetLabel").textContent = `€${ANNUAL_BUDGET}m`;
  fill.style.width = `${ratio}%`;
  fill.classList.toggle("over", cost > ANNUAL_BUDGET);

  const remaining = ANNUAL_BUDGET - cost;
  document.getElementById("budgetStatus").innerHTML =
    remaining >= 0
      ? `<span class="badge">€${remaining}m remaining</span>`
      : `<span class="badge danger">€${Math.abs(remaining)}m over budget</span>`;
}

function renderSummary(year) {
  const teamMultiplier = overallTeamMultiplier(
    activeFormationId,
    formation,
    selectedPolicies
  );

  const summary = scenarioSummary({
    year,
    selectedPolicyIds: selectedPolicies,
    teamMultiplier
  });

  const cards = [
    ["Policies selected", selectedPolicies.size],
    ["Delivery capacity", `${Math.round(teamMultiplier * 100)}%`],
    ["Governance conditions", Math.round(summary.governanceAverage)],
    [
      "Annual balance",
      summary.remainingBudget >= 0
        ? `+€${summary.remainingBudget}m`
        : `−€${Math.abs(summary.remainingBudget)}m`
    ]
  ];

  document.getElementById("summaryGrid").innerHTML = cards
    .map(
      ([label, value]) => `
        <div class="summary-card">
          <span class="small">${label}</span>
          <span class="summary-value">${value}</span>
        </div>
      `
    )
    .join("");
}

function renderMetrics(year) {
  const teamMultiplier = overallTeamMultiplier(
    activeFormationId,
    formation,
    selectedPolicies
  );

  document.getElementById("metrics").innerHTML = Object.entries(
    indicators
  )
    .map(([key, indicator]) => {
      const potential = formatScore(
        potentialIndicatorValue({
          indicatorKey: key,
          year,
          selectedPolicyIds: selectedPolicies
        })
      );

      const actual = formatScore(
        achievedIndicatorValue({
          indicatorKey: key,
          year,
          selectedPolicyIds: selectedPolicies,
          teamMultiplier
        })
      );

      return `
        <div class="metric">
          <div class="metric-head">
            <strong>${indicator.label}</strong>
            <span>${actual} achieved / ${potential} potential</span>
          </div>
          <div class="dual-track">
            <div class="potential" style="width:${potential}%"></div>
            <div class="actual" style="width:${actual}%"></div>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderLosses(year) {
  const teamMultiplier = overallTeamMultiplier(
    activeFormationId,
    formation,
    selectedPolicies
  );

  const losses = Object.entries(conditions)
    .map(([key, condition]) => {
      const score = conditionValueAtYear({
        conditionKey: key,
        year,
        selectedPolicyIds: selectedPolicies
      });

      return {
        label: condition.lossLabel,
        score,
        loss: (1 - score / 100) * condition.weight
      };
    })
    .sort((a, b) => b.loss - a.loss);

  losses.push({
    label: "Government formation",
    score: teamMultiplier * 100,
    loss: Math.max(0, 1 - teamMultiplier)
  });

  document.getElementById("lossList").innerHTML = losses
    .sort((a, b) => b.loss - a.loss)
    .map(
      item => `
        <li class="loss-row">
          <div>
            <strong>${item.label}</strong>
            <div class="small">Current condition: ${Math.round(item.score)} / 100</div>
          </div>
          <strong>−${Math.round(item.loss * 100)} pts</strong>
        </li>
      `
    )
    .join("");
}

function polarPoint(cx, cy, radius, angle) {
  return {
    x: cx + Math.cos(angle) * radius,
    y: cy + Math.sin(angle) * radius
  };
}

function polygonPoints(values, cx, cy, radius) {
  const count = values.length;

  return values
    .map((value, index) => {
      const angle = -Math.PI / 2 + (Math.PI * 2 * index) / count;
      const point = polarPoint(
        cx,
        cy,
        radius * clamp(value) / 100,
        angle
      );
      return `${point.x.toFixed(1)},${point.y.toFixed(1)}`;
    })
    .join(" ");
}

function drawRadar(svgId, axes, series) {
  const svg = document.getElementById(svgId);
  const cx = 210;
  const cy = 210;
  const radius = 142;
  const count = axes.length;
  const levels = [20, 40, 60, 80, 100];

  const grid = levels
    .map(level => {
      const points = axes
        .map((_, index) => {
          const angle = -Math.PI / 2 + (Math.PI * 2 * index) / count;
          const point = polarPoint(cx, cy, radius * level / 100, angle);
          return `${point.x.toFixed(1)},${point.y.toFixed(1)}`;
        })
        .join(" ");

      return `<polygon class="radar-grid-line" points="${points}"></polygon>`;
    })
    .join("");

  const axisLines = axes
    .map((_, index) => {
      const angle = -Math.PI / 2 + (Math.PI * 2 * index) / count;
      const end = polarPoint(cx, cy, radius, angle);
      return `<line class="radar-axis" x1="${cx}" y1="${cy}" x2="${end.x}" y2="${end.y}"></line>`;
    })
    .join("");

  const labels = axes
    .map((axis, index) => {
      const angle = -Math.PI / 2 + (Math.PI * 2 * index) / count;
      const point = polarPoint(cx, cy, radius + 35, angle);
      const anchor =
        Math.abs(Math.cos(angle)) < 0.25
          ? "middle"
          : Math.cos(angle) > 0
          ? "start"
          : "end";

      return `
        <text class="radar-label" x="${point.x}" y="${point.y}" text-anchor="${anchor}">
          ${axis.label}
        </text>
      `;
    })
    .join("");

  const polygons = series
    .map(
      item => `
        <polygon class="${item.className}" points="${polygonPoints(
        item.values,
        cx,
        cy,
        radius
      )}"></polygon>
      `
    )
    .join("");

  const points = series
    .map(item =>
      item.values
        .map((value, index) => {
          const angle = -Math.PI / 2 + (Math.PI * 2 * index) / count;
          const point = polarPoint(
            cx,
            cy,
            radius * clamp(value) / 100,
            angle
          );
          return `<circle class="${item.pointClass || ""}" cx="${point.x}" cy="${point.y}" r="3.5"></circle>`;
        })
        .join("")
    )
    .join("");

  svg.innerHTML = `${grid}${axisLines}${polygons}${points}${labels}`;
}

function renderRadars(year) {
  const teamMultiplier = overallTeamMultiplier(
    activeFormationId,
    formation,
    selectedPolicies
  );

  const outcomeAxes = Object.entries(indicators).map(
    ([key, indicator]) => ({
      key,
      label: indicator.label
    })
  );

  const potentialValues = outcomeAxes.map(axis =>
    formatScore(
      potentialIndicatorValue({
        indicatorKey: axis.key,
        year,
        selectedPolicyIds: selectedPolicies
      })
    )
  );

  const achievedValues = outcomeAxes.map(axis =>
    formatScore(
      achievedIndicatorValue({
        indicatorKey: axis.key,
        year,
        selectedPolicyIds: selectedPolicies,
        teamMultiplier
      })
    )
  );

  drawRadar("outcomesRadar", outcomeAxes, [
    {
      values: potentialValues,
      className: "radar-area-potential",
      pointClass: "radar-point-potential"
    },
    {
      values: achievedValues,
      className: "radar-area-actual",
      pointClass: "radar-point-actual"
    }
  ]);

  const conditionAxes = Object.entries(conditions).map(
    ([key, condition]) => ({
      key,
      label: condition.label
    })
  );

  drawRadar("conditionsRadar", conditionAxes, [
    {
      values: conditionAxes.map(axis => conditions[axis.key].value),
      className: "radar-area-baseline",
      pointClass: ""
    },
    {
      values: conditionAxes.map(axis =>
        conditionValueAtYear({
          conditionKey: axis.key,
          year,
          selectedPolicyIds: selectedPolicies
        })
      ),
      className: "radar-area-actual",
      pointClass: "radar-point-current"
    }
  ]);
}

function renderExplanation(year) {
  const cost = annualPolicyCost(selectedPolicies);
  const teamMultiplier = overallTeamMultiplier(
    activeFormationId,
    formation,
    selectedPolicies
  );

  const element = document.getElementById("explanation");

  if (!selectedPolicies.size) {
    element.textContent =
      "Select at least one policy to see how the government team performs.";
    return;
  }

  if (cost > ANNUAL_BUDGET) {
    element.textContent =
      "The selected policy package exceeds the annual budget before implementation capacity is considered.";
    return;
  }

  if (teamMultiplier < 0.55) {
    element.textContent =
      "The selected policy package is not fully supported by the current government formation. Reorganise the ministries below to close the delivery gap.";
    return;
  }

  if (year <= 2029) {
    element.textContent =
      "The first years are dominated by setup costs, institutional work and coordination between ministries. Most benefits remain delayed.";
    return;
  }

  element.textContent =
    "The policy package defines the goal. Governance conditions and the government formation determine how much of that goal can be delivered. Reorganising ministries can improve achieved results without changing the policies themselves.";
}

function renderResults() {
  const year = Number(document.getElementById("yearSlider").value);
  document.getElementById("selectedYear").textContent = year;

  renderBudget();
  renderCoverage();
  renderSummary(year);
  renderMetrics(year);
  renderRadars(year);
  renderLosses(year);
  renderExplanation(year);
}

function renderAll() {
  renderPolicies();
  renderFormationSelector();
  renderFormation();
  renderSubstitutes();
  renderResults();
}

document
  .getElementById("yearSlider")
  .addEventListener("input", renderResults);

renderConditions();
renderAll();