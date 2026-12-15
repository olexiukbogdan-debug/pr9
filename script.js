// ПР №8 — The Witcher 3: Wild Hunt. JavaScript: змінні, функції, об'єкти, DOM, події.
'use strict';

// 1. Дані: масив об'єктів
const characters = [
  { id: 'geralt',    name: 'Геральт з Рівії',        role: 'Герої',     text: 'Відьмак, мисливець на чудовиськ. Шукає Цирі, яку переслідує Дикий Гон.' },
  { id: 'ciri',      name: 'Цірілла (Цирі)',         role: 'Герої',     text: 'Названа донька Геральта, володарка Старшої Крові та здатності мандрувати між світами.' },
  { id: 'yennefer',  name: 'Йеннифер з Венгерберга', role: 'Чародійки', text: 'Могутня чародійка, кохана Геральта і названа мати Цирі.' },
  { id: 'triss',     name: 'Трісс Мерігольд',        role: 'Чародійки', text: 'Чародійка з Темерії, давня подруга Геральта, допомагає переслідуваним магам.' },
  { id: 'dandelion', name: 'Лютик',                  role: 'Союзники',  text: 'Поет і бард, найвірніший друг Геральта, власник кабаре «Хіменея» в Новіграді.' },
  { id: 'vesemir',   name: 'Весемир',                role: 'Союзники',  text: 'Найстаріший відьмак Каер Морхена, наставник Геральта.' },
  { id: 'eredin',    name: 'Ерредін',                role: 'Вороги',    text: 'Ватажок Дикого Гону, ельф із Ундвіку, що полює на Цирі.' },
  { id: 'emhyr',     name: 'Емгир вар Емрейс',       role: 'Вороги',    text: 'Імператор Нільфгаарду, батько Цирі, чиї плани впливають на хід війни.' }
];

// 2. Пошук елементів DOM
const grid = document.getElementById('characters-grid');
const filters = document.getElementById('filters');

// 3. Динамічне створення карток (createElement + appendChild)
function createCard(ch) {
  const card = document.createElement('article');
  card.className = 'card';
  card.dataset.role = ch.role;

  const img = document.createElement('img');
  img.src = `img/${ch.id}.svg`;
  img.alt = ch.name;
  img.width = 400;
  img.height = 500;

  const body = document.createElement('div');
  body.className = 'card-body';
  body.innerHTML = `<span class="tag">${ch.role}</span><h3>${ch.name}</h3><p>${ch.text}</p>`;

  card.append(img, body);

  // події миші
  card.addEventListener('mouseover', () => card.classList.add('highlight'));
  card.addEventListener('mouseout', () => card.classList.remove('highlight'));
  card.addEventListener('click', () => console.log('Обрано персонажа:', ch.name, ch));
  return card;
}

function renderCharacters(role = 'Усі') {
  grid.innerHTML = '';
  const list = role === 'Усі' ? characters : characters.filter(c => c.role === role);
  list.forEach(c => grid.appendChild(createCard(c)));
  console.log(`Показано карток: ${list.length} (фільтр: ${role})`);
}

// 4. Кнопки-фільтри створюються з унікальних ролей
const roles = ['Усі', ...new Set(characters.map(c => c.role))];
roles.forEach((role, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'filter-btn' + (i === 0 ? ' active' : '');
  b.textContent = role;
  b.addEventListener('click', () => {
    filters.querySelectorAll('.filter-btn').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    renderCharacters(role);
  });
  filters.appendChild(b);
});
renderCharacters();

// 5. Зміна стилів: світла / темна тема
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
  const light = document.body.classList.toggle('light');
  themeBtn.textContent = light ? '🌙 Темна тема' : '☀ Світла тема';
});

// 6. Показати / сховати спойлер
const spoilerBtn = document.getElementById('spoiler-btn');
const spoiler = document.getElementById('spoiler');
spoilerBtn.addEventListener('click', () => {
  spoiler.hidden = !spoiler.hidden;
  spoilerBtn.textContent = spoiler.hidden ? 'Показати спойлер про фінал' : 'Сховати спойлер';
});

// 7. Лічильник лайків
let likes = 0;
const likeCount = document.getElementById('like-count');
document.getElementById('like-btn').addEventListener('click', () => {
  likes++;
  likeCount.textContent = likes;
});

// 8. Форма відгуків: подія input (лічильник) та submit (динамічне додавання)
const form = document.getElementById('review-form');
const textArea = document.getElementById('text');
const counter = document.getElementById('counter');
const list = document.getElementById('reviews-list');

textArea.addEventListener('input', () => {
  const len = textArea.value.length;
  counter.textContent = `${len} / 200`;
  counter.classList.toggle('warn', len > 180);
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const author = document.getElementById('author').value.trim();
  const text = textArea.value.trim();
  if (!author || !text) return;
  const item = document.createElement('div');
  item.className = 'review';
  const b = document.createElement('b');
  b.textContent = author;           // textContent — захист від вставки HTML
  const p = document.createElement('p');
  p.textContent = text;
  item.append(b, p);
  list.prepend(item);
  form.reset();
  counter.textContent = '0 / 200';
  console.log('Додано відгук від', author);
});

// 9. Кнопка «Нагору»: подія scroll
const toTop = document.getElementById('to-top');
window.addEventListener('scroll', () => { toTop.hidden = window.scrollY < 400; });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ================= ПР №9: мобільне меню («бургер») =================
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  burger.classList.toggle('active', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
}

burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));

// закриваємо меню після вибору пункту, по Escape та при переході на широкий екран
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });
