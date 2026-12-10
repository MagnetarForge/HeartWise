// HeartWise application entry point. Start each feature module safely.
import { initNavigation } from "./modules/navigation.js";
import { initMealPlanner } from "./modules/meal-planner.js";
import { initInteractions } from "./modules/interactions.js";

function startHeartWise() {
  initNavigation();
  initMealPlanner();
  initInteractions();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startHeartWise, { once: true });
} else {
  startHeartWise();
}
