// Seven-day meal data and selector behaviour.
const days = [
  { name: "Monday", meals: [["Breakfast","Vegetable oats","i-bowl"],["Fruit","Guava","i-apple"],["Lunch","Roti + moong dal + lauki","i-bowl"],["Snack","Roasted chana","i-carrot"],["Dinner","Moong dal vegetable khichdi","i-bowl"]] },
  { name: "Tuesday", meals: [["Breakfast","Besan chilla","i-bowl"],["Fruit","Apple","i-apple"],["Lunch","Small rice + masoor dal + tori","i-bowl"],["Snack","Plain curd or a few unsalted almonds","i-bowl"],["Dinner","Roti + pumpkin + dal","i-bowl"]] },
  { name: "Wednesday", meals: [["Breakfast","Vegetable poha","i-bowl"],["Fruit","Papaya","i-apple"],["Lunch","Roti + chana dal + beans","i-bowl"],["Snack","Roasted chana","i-carrot"],["Dinner","Vegetable dalia","i-bowl"]] },
  { name: "Thursday", meals: [["Breakfast","Idli + sambar","i-bowl"],["Fruit","Guava","i-apple"],["Lunch","Small rice + dal + bhindi","i-bowl"],["Snack","One small fruit","i-apple"],["Dinner","Roti + lauki chana dal","i-bowl"]] },
  { name: "Friday", meals: [["Breakfast","Vegetable dalia","i-bowl"],["Fruit","Apple","i-apple"],["Lunch","Roti + dal + seasonal sabzi","i-bowl"],["Snack","A few unsalted almonds","i-carrot"],["Dinner","Vegetable khichdi","i-bowl"]] },
  { name: "Saturday", meals: [["Breakfast","Besan chilla","i-bowl"],["Fruit","Papaya","i-apple"],["Lunch","Small rice + rajma + sabzi","i-bowl"],["Snack","Roasted chana","i-carrot"],["Dinner","Roti + dal + vegetables","i-bowl"]] },
  { name: "Sunday", meals: [["Breakfast","Vegetable upma","i-bowl"],["Fruit","Seasonal fruit","i-apple"],["Lunch","Roti + dal + kaddu","i-bowl"],["Snack","Plain curd","i-bowl"],["Dinner","Light vegetable khichdi","i-bowl"]] }
];

export function initMealPlanner() {
  const tabs = [...document.querySelectorAll(".dayTab")];
  const mealsContainer = document.getElementById("dayMeals");
  const title = document.getElementById("dayTitle");
  if (!tabs.length || !mealsContainer || !title) return { days, showDay: () => {} };

  function showDay(index) {
    const selected = days[index];
    if (!selected) return;
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(i === index));
      tab.setAttribute("tabindex", i === index ? "0" : "-1");
    });
    title.textContent = `${selected.name}'s meals`;
    mealsContainer.innerHTML = selected.meals.map(([label, food, icon]) => `
      <article class="dayMeal">
        <div class="mini" aria-hidden="true"><svg width="21" height="21"><use href="#${icon}"></use></svg></div>
        <span>${label}</span><strong>${food}</strong>
      </article>`).join("");
  }

  tabs.forEach((tab) => tab.addEventListener("click", () => showDay(Number(tab.dataset.day))));
  const todayIndex = (new Date().getDay() + 6) % 7;
  showDay(todayIndex);
  const todayHint = document.getElementById("todayHint");
  if (todayHint) todayHint.textContent = `Today is ${days[todayIndex].name}. You can choose another day below.`;
  return { days, showDay };
}
