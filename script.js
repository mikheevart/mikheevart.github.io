const BASE = "https://" + "https://github.com";

const projects = [
  {
    name: "NiceGUI-FPV-Drone-Simulator",
    category: "python",
    desc: "Симулятор полета дрона в 3D и пульт управления с видом из кабины и настройкой физики.",
    tags: ["Python", "NiceGUI", "Three.js"]
  },
  {
    name: "wp-mikheevart",
    category: "wp",
    desc: "Темная тема оформления для блога и портфолио на WordPress в палитре Tokyo Night.",
    tags: ["WordPress", "PHP", "UIkit 3"]
  },
  {
    name: "woouikit",
    category: "wp",
    desc: "Стартовый шаблон интернет-магазина под WooCommerce с легкой адаптивной сеткой.",
    tags: ["WooCommerce", "PHP", "UIkit 3"]
  },
  {
    name: "uikitshop",
    category: "wp",
    desc: "Фронтенд-макет витрины магазина с каталогом товаров и выезжающей корзиной.",
    tags: ["HTML5", "CSS3", "UIkit 3"]
  },
  {
    name: "laravel-parser",
    category: "php",
    desc: "Инструмент сбора контента с админ-панелью на Filament и выгрузкой постов через REST API.",
    tags: ["Laravel 11", "Filament", "PHP"]
  },
  {
    name: "vue-audio-neon-game",
    category: "creative",
    desc: "Интерактивный браузерный проект с неоновой графикой и генерацией звука на Vue 3.",
    tags: ["Vue 3", "Vite", "Web Audio"]
  },
  {
    name: "QuizLand",
    category: "python",
    desc: "Веб-платформа для создания и прохождения онлайн-тестов без перезагрузки страниц.",
    tags: ["Django", "Python", "AJAX", "UIkit 3"]
  },
  {
    name: "buisnes_pro",
    category: "python",
    desc: "Корпоративный портал на связке Django и Wagtail CMS с адаптивным интерфейсом.",
    tags: ["Django", "Wagtail", "Python"]
  },
  {
    name: "RuStream-Parser-App",
    category: "python",
    desc: "Утилита с графическим интерфейсом для извлечения и скачивания видеоматериалов.",
    tags: ["Python", "Streamlit"]
  },
  {
    name: "webdev-portfolio",
    category: "python",
    desc: "Персональный сайт-визитка и блог разработчика на бэкенде Django.",
    tags: ["Django", "Python", "UIkit 3"]
  }
];

const grid = document.getElementById('projects-grid');
const buttons = document.querySelectorAll('.filter-btn');

function renderProjects(filter = 'all') {
  grid.innerHTML = '';
  projects
    .filter(p => filter === 'all' || p.category === filter)
    .forEach((p, index) => {
      const tagsHtml = p.tags.map(t => `<span class="tag">${t}</span>`).join('');
      const card = document.createElement('article');
      card.className = 'project-card animate-in';
      card.style.animationDelay = `${index * 45}ms`;
      card.innerHTML = `
        <div>
          <div class="project-title">${p.name}</div>
          <p class="project-desc">${p.desc}</p>
        </div>
        <div class="project-footer">
          <div class="tags">${tagsHtml}</div>
          <a href="${BASE}/mikheevart/${p.name}" target="_blank" class="project-link">Код →</a>
        </div>
      `;
      grid.appendChild(card);
    });
}


buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});

renderProjects();

