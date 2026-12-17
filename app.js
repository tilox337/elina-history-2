const main = document.querySelector("main"),
  nav = document.querySelector("nav"),
  menu = document.querySelector(".menu");
const questions = [
  [
    "Какие страны подписали соглашение о создании СНГ 8 декабря 1991 года?",
    [
      "Беларусь, Россия и Казахстан",
      "Беларусь, Россия и Украина",
      "Беларусь и Россия",
    ],
    1,
    "Соглашение подписали в Вискулях. Казахстан участвовал в подписании протокола 21 декабря.",
  ],
  [
    "Какой договор Беларусь и Россия подписали 8 декабря 1999 года?",
    [
      "О создании Союзного государства",
      "О создании Сообщества",
      "О создании ЕАЭС",
    ],
    0,
    "Сообщество возникло в 1996 году, а договор о Союзном государстве подписали тремя годами позже.",
  ],
  [
    "Что сохранили участники Союзного государства согласно статье 6 договора?",
    [
      "Только свои флаги",
      "Только право на собственный герб",
      "Суверенитет и собственные конституции",
    ],
    2,
    "Государства передали общим органам только согласованные полномочия.",
  ],
  [
    "Когда вступил в силу договор о ЕАЭС?",
    ["29 мая 2014 года", "1 января 2015 года", "2 апреля 1997 года"],
    1,
    "Договор подписали в мае 2014 года, а действовать он начал в январе следующего года.",
  ],
  [
    "Как называется постоянный регулирующий орган ЕАЭС?",
    [
      "Евразийская экономическая комиссия",
      "Исполнительный комитет СНГ",
      "Высший Государственный Совет",
    ],
    0,
    "Комиссия принимает обязательные решения в пределах полномочий, переданных ей странами ЕАЭС.",
  ],
  [
    "Гражданка Беларуси заключила трудовой договор в Казахстане без разрешения на работу. Какая свобода ЕАЭС это позволяет?",
    ["Движение капитала", "Движение товаров", "Движение рабочей силы"],
    2,
    "Статья 97 договора о ЕАЭС освобождает работников из стран Союза от получения такого разрешения.",
  ],
];
function render() {
  const target = location.hash.slice(1);
  const section = ["cis", "dates", "union", "market", "terms"].includes(target);
  const id = section
    ? "theory"
    : ["theory", "practice", "quiz", "about", "sources"].includes(target)
      ? target
      : "home";
  main.replaceChildren(document.getElementById(id).content.cloneNode(true));
  document.querySelectorAll("nav a").forEach((a) => {
    a.classList.toggle("active", a.hash === "#" + id);
    if (a.hash === "#" + id) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", "Открыть меню");
  if (section) document.getElementById(target).scrollIntoView();
  else window.scrollTo({ top: 0, behavior: "instant" });
  document.title =
    {
      home: "Беларусь в интеграционных процессах",
      theory: "Теория",
      practice: "Практика",
      quiz: "Проверь себя",
      about: "О создателе",
      sources: "Источники",
    }[id] + " · Беларусь, 1991–2015";
  if (id === "practice") {
    const t = document.querySelector("textarea");
    try {
      t.value = localStorage.getItem("elina-history-2-note") || "";
      t.addEventListener("input", () => {
        try {
          localStorage.setItem("elina-history-2-note", t.value);
        } catch {}
      });
    } catch {}
  }
  if (id === "quiz") buildQuiz();
}
function buildQuiz() {
  const f = document.querySelector("#test");
  questions.forEach((q, i) => {
    const field = document.createElement("fieldset");
    field.innerHTML =
      `<legend>${i + 1}. ${q[0]}</legend>` +
      q[1]
        .map(
          (o, j) =>
            `<label><input type="radio" name="q${i}" value="${j}" required><span>${o}</span></label>`,
        )
        .join("");
    f.append(field);
  });
  f.insertAdjacentHTML(
    "beforeend",
    '<button class="button" type="submit">Проверить ответы</button> <button class="button" type="reset">Начать заново</button>',
  );
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    let score = 0;
    f.querySelectorAll(".feedback").forEach((x) => x.remove());
    questions.forEach((q, i) => {
      const ok = Number(new FormData(f).get("q" + i)) === q[2];
      if (ok) score++;
      const p = document.createElement("div");
      p.className = "feedback" + (ok ? "" : " wrong");
      p.textContent =
        (ok ? "Верно. " : "Правильный ответ: " + q[1][q[2]] + ". ") + q[3];
      f.querySelectorAll("fieldset")[i].append(p);
    });
    document.querySelector("#result").innerHTML =
      `<div class="result-box"><h2>Ваш результат: ${score} из ${questions.length}</h2><p>${score === 6 ? "Отлично! Вы усвоили основные события и понятия." : "Разберите пояснения и вернитесь к теории, чтобы закрепить материал."}</p><a href="#theory">Повторить теорию</a></div>`;
    document.querySelector("#result").scrollIntoView({ behavior: "smooth" });
  });
  f.addEventListener("reset", () => {
    f.querySelectorAll(".feedback").forEach((x) => x.remove());
    document.querySelector("#result").replaceChildren();
  });
}
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
});
addEventListener("hashchange", render);
render();
