const fieldIds = [
  "salary1",
  "salary2",
  "extraIncome",
  "rent",
  "utilities",
  "food",
  "transport",
  "loans",
  "education",
  "entertainment",
  "health",
  "other",
];

function getValue(id) {
  return Number(document.getElementById(id).value) || 0;
}

function saveFormState() {
  const state = {};
  fieldIds.forEach((id) => {
    state[id] = document.getElementById(id).value;
  });
  localStorage.setItem("budgetFormState", JSON.stringify(state));
}

function restoreFormState() {
  const saved = localStorage.getItem("budgetFormState");
  if (!saved) {
    return;
  }

  const parsed = JSON.parse(saved);
  fieldIds.forEach((id) => {
    if (typeof parsed[id] !== "undefined") {
      document.getElementById(id).value = parsed[id];
    }
  });
}

function calculateBudget() {
  const salary1 = getValue("salary1");
  const salary2 = getValue("salary2");
  const extraIncome = getValue("extraIncome");
  const totalIncome = salary1 + salary2 + extraIncome;

  const rent = getValue("rent");
  const utilities = getValue("utilities");
  const food = getValue("food");
  const transport = getValue("transport");
  const loans = getValue("loans");
  const education = getValue("education");

  const entertainment = getValue("entertainment");
  const health = getValue("health");
  const other = getValue("other");

  const totalExpenses =
    rent +
    utilities +
    food +
    transport +
    loans +
    education +
    entertainment +
    health +
    other;

  const balance = totalIncome - totalExpenses;
  const expensePercent = totalIncome > 0 ? (totalExpenses / totalIncome) * 100 : 0;

  let statusText = "";
  let statusClass = "";
  let advice = "";

  if (balance > 0) {
    statusText = "У вас положительный баланс";
    statusClass = "positive";
    advice = "Хороший результат. Часть оставшихся денег можно отложить в накопления или инвестировать.";
  } else if (balance < 0) {
    statusText = "Расходы превышают доходы";
    statusClass = "negative";
    advice = "Стоит пересмотреть необязательные расходы, развлечения, покупки и кредиты.";
  } else {
    statusText = "Доходы равны расходам";
    statusClass = "neutral";
    advice = "Бюджет сбалансирован, но желательно создать финансовую подушку.";
  }

  const needs = rent + utilities + food + transport + loans + education;
  const wants = entertainment + other;
  const savingsPossible = balance;

  const resultBlock = document.getElementById("result");
  resultBlock.hidden = false;
  resultBlock.innerHTML = `
    <h3>Результат расчёта</h3>
    <p>Общий доход семьи: <strong>${totalIncome.toLocaleString()} ₽</strong></p>
    <p>Общие расходы семьи: <strong>${totalExpenses.toLocaleString()} ₽</strong></p>
    <p>Остаток бюджета: <span class="${statusClass}">${balance.toLocaleString()} ₽</span></p>
    <p>Расходы составляют: <strong>${expensePercent.toFixed(1)}%</strong> от дохода</p>
    <p class="${statusClass}">${statusText}</p>
    <div class="advice">
      <strong>Совет:</strong> ${advice}
    </div>
    <div class="advice">
      <p><strong>Анализ по правилу 50/30/20:</strong></p>
      <ul>
        <li>Желательно тратить до 50% дохода на обязательные расходы.</li>
        <li>До 30% — на желания и развлечения.</li>
        <li>Около 20% — откладывать или инвестировать.</li>
      </ul>
      <p>Ваши обязательные расходы: <strong>${needs.toLocaleString()} ₽</strong></p>
      <p>Ваши расходы на желания: <strong>${wants.toLocaleString()} ₽</strong></p>
      <p>Потенциальные накопления: <strong>${savingsPossible.toLocaleString()} ₽</strong></p>
    </div>
  `;
}

function resetForm() {
  fieldIds.forEach((id) => {
    document.getElementById(id).value = "";
  });
  localStorage.removeItem("budgetFormState");
  const resultBlock = document.getElementById("result");
  resultBlock.hidden = true;
  resultBlock.innerHTML = "";
}

function initializeTheme() {
  const themeToggleBtn = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("budgetTheme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    themeToggleBtn.textContent = "☀️ Светлая тема";
  }

  themeToggleBtn.addEventListener("click", () => {
    const isDarkTheme = document.body.classList.toggle("dark-theme");
    themeToggleBtn.textContent = isDarkTheme ? "☀️ Светлая тема" : "🌙 Тёмная тема";
    localStorage.setItem("budgetTheme", isDarkTheme ? "dark" : "light");
  });
}

function bindEvents() {
  document.getElementById("calculateBtn").addEventListener("click", () => {
    calculateBudget();
    saveFormState();
  });

  document.getElementById("resetBtn").addEventListener("click", resetForm);

  fieldIds.forEach((id) => {
    document.getElementById(id).addEventListener("input", saveFormState);
  });
}

restoreFormState();
initializeTheme();
bindEvents();
