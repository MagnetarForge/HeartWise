const days=[
{name:'Monday',meals:[['Breakfast','Vegetable oats','i-bowl'],['Fruit','Guava','i-apple'],['Lunch','Roti + moong dal + lauki','i-bowl'],['Snack','Roasted chana','i-carrot'],['Dinner','Moong dal vegetable khichdi','i-bowl']]},
{name:'Tuesday',meals:[['Breakfast','Besan chilla','i-bowl'],['Fruit','Apple','i-apple'],['Lunch','Small rice + masoor dal + tori','i-bowl'],['Snack','Plain curd or a few unsalted almonds','i-bowl'],['Dinner','Roti + pumpkin + dal','i-bowl']]},
{name:'Wednesday',meals:[['Breakfast','Vegetable poha','i-bowl'],['Fruit','Papaya','i-apple'],['Lunch','Roti + chana dal + beans','i-bowl'],['Snack','Roasted chana','i-carrot'],['Dinner','Vegetable dalia','i-bowl']]},
{name:'Thursday',meals:[['Breakfast','Idli + sambar','i-bowl'],['Fruit','Guava','i-apple'],['Lunch','Small rice + dal + bhindi','i-bowl'],['Snack','One small fruit','i-apple'],['Dinner','Roti + lauki chana dal','i-bowl']]},
{name:'Friday',meals:[['Breakfast','Vegetable dalia','i-bowl'],['Fruit','Apple','i-apple'],['Lunch','Roti + dal + seasonal sabzi','i-bowl'],['Snack','A few unsalted almonds','i-carrot'],['Dinner','Vegetable khichdi','i-bowl']]},
{name:'Saturday',meals:[['Breakfast','Besan chilla','i-bowl'],['Fruit','Papaya','i-apple'],['Lunch','Small rice + rajma + sabzi','i-bowl'],['Snack','Roasted chana','i-carrot'],['Dinner','Roti + dal + vegetables','i-bowl']]},
{name:'Sunday',meals:[['Breakfast','Vegetable upma','i-bowl'],['Fruit','Seasonal fruit','i-apple'],['Lunch','Roti + dal + kaddu','i-bowl'],['Snack','Plain curd','i-bowl'],['Dinner','Light vegetable khichdi','i-bowl']]}
];
const dayTabs=[...document.querySelectorAll('.dayTab')], dayMeals=document.getElementById('dayMeals'), dayTitle=document.getElementById('dayTitle');
function showDay(i){dayTabs.forEach((b,n)=>b.setAttribute('aria-selected',n===i?'true':'false'));const d=days[i];dayTitle.textContent=d.name+"'s meals";dayMeals.innerHTML=d.meals.map(([label,food,icon])=>`<div class="dayMeal"><div class="mini"><svg width="21" height="21"><use href="#${icon}"/></svg></div><span>${label}</span><strong>${food}</strong></div>`).join('')}
dayTabs.forEach((b)=>b.addEventListener('click',()=>showDay(Number(b.dataset.day))));showDay(0);
const plateText={veg:'Fill half the plate with vegetables. Choose lauki, tori, kaddu, beans, carrots and other seasonal sabzi.',protein:'Add dal, chana, rajma or another suitable protein. Ask the doctor if kidney disease changes the right amount.',grain:'Choose whole-wheat roti or a small serving of rice. The right amount may change with other health needs.'};
document.querySelectorAll('.plateBtn').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.plateBtn').forEach(x=>x.setAttribute('aria-pressed','false'));
  b.setAttribute('aria-pressed','true');
  const explanation=document.getElementById('plateExplain');
  explanation.textContent=plateText[b.dataset.plate];
  explanation.classList.remove('is-updating');
  void explanation.offsetWidth;
  explanation.classList.add('is-updating');
  document.querySelectorAll('.plate-zone').forEach(zone=>zone.classList.remove('is-active'));
  const selectedZone=document.querySelector(`.zone-${b.dataset.plate}`);
  if(selectedZone) selectedZone.classList.add('is-active');
}));
const menuBtn=document.getElementById('menuBtn'), navlinks=document.getElementById('navlinks');menuBtn.addEventListener('click',()=>{const open=navlinks.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(open))});navlinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{navlinks.classList.remove('open');menuBtn.setAttribute('aria-expanded','false')}));

// Magnetar interaction layer
(() => {
  const progress = document.getElementById('scrollProgress');
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const value = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = `${Math.min(100, Math.max(0, value))}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  // Reveal content gently as it enters the viewport.
  const revealTargets = document.querySelectorAll(
    'main section .sectionHead, .meal, .dayPanel, .foodPanel, .meatCard, .medicineBox, .rule, .habit, .alert'
  );
  revealTargets.forEach((el) => el.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  // Select today's weekday automatically, while keeping all days available.
  const todayIndex = (new Date().getDay() + 6) % 7; // Monday = 0
  if (typeof showDay === 'function' && Array.isArray(days) && days[todayIndex]) {
    showDay(todayIndex);
    const hint = document.getElementById('todayHint');
    if (hint) hint.textContent = `Today is ${days[todayIndex].name}. You can choose another day below.`;
  }

  // Print control (no inline event handler).
  const printBtn = document.getElementById('printBtn');
  if (printBtn) printBtn.addEventListener('click', () => window.print());

  // Close the mobile menu after choosing a section and return focus to the menu button.
  const nav = document.getElementById('navlinks');
  const menu = document.getElementById('menuBtn');
  if (nav && menu) {
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
      });
    });
  }
})();
