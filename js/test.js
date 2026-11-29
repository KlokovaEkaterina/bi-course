var questions = [
  {
    type: "single",
    text: "Что означает аббревиатура BI?",
    options: ["Business Intelligence", "Basic Interface", "Business Integration", "Binary Information"],
    correct: 0
  },
  {
    type: "single",
    text: "Какой показатель называют KPI?",
    options: [
      "Любую метрику, которую можно посчитать по данным",
      "Ключевой показатель эффективности, привязанный к цели и имеющий пороговые значения",
      "Показатель, который рассчитывают один раз в год",
      "Среднее значение всех метрик отчёта"
    ],
    correct: 1
  },
  {
    type: "single",
    text: "Чем OLAP-система отличается от OLTP-системы?",
    options: [
      "OLAP быстрее выполняет вставку одной записи",
      "OLAP хранит только текущее состояние данных",
      "OLAP предназначена для аналитических агрегированных запросов по истории",
      "OLAP не использует SQL"
    ],
    correct: 2
  },
  {
    type: "single",
    text: "Что делает ETL-процесс?",
    options: [
      "Строит графики по готовым таблицам",
      "Разграничивает доступ пользователей к отчётам",
      "Удаляет устаревшие дашборды",
      "Извлекает данные, преобразует их и загружает в хранилище"
    ],
    correct: 3
  },
  {
    type: "single",
    text: "Какой тип диаграммы лучше всего подходит для динамики показателя за 12 месяцев?",
    options: ["Линейный график", "Круговая диаграмма", "Точечная диаграмма", "Карточка KPI"],
    correct: 0
  },
  {
    type: "single",
    text: "Что такое хранилище данных (DWH)?",
    options: [
      "Файл Excel с отчётами за текущий месяц",
      "Централизованное хранилище истории данных с едиными правилами расчёта",
      "База данных интернет-магазина для оформления заказов",
      "Программа для построения графиков"
    ],
    correct: 1
  },
  {
    type: "single",
    text: "Что представляет собой схема «звезда»?",
    options: [
      "Несколько таблиц фактов без измерений",
      "Иерархию отчётов «руководитель → отдел → сотрудник»",
      "Таблицу фактов в центре и денормализованные таблицы измерений вокруг",
      "Только нормализованные таблицы без фактов"
    ],
    correct: 2
  },
  {
    type: "single",
    text: "Для чего на дашборде нужен фильтр?",
    options: [
      "Чтобы ускорить загрузку страницы",
      "Чтобы скрыть ошибки в данных",
      "Чтобы запретить пользователям выгрузку",
      "Чтобы интерактивно ограничивать данные во всех связанных элементах"
    ],
    correct: 3
  },
  {
    type: "single",
    text: "В чём заключается ошибка «среднее средних»?",
    options: [
      "Усредняются уже рассчитанные средние без учёта размера групп",
      "Среднее считается только по двум значениям",
      "Среднее заменяют медианой",
      "Среднее считается по всей таблице целиком"
    ],
    correct: 0
  },
  {
    type: "single",
    text: "Что НЕ является характеристикой качества данных?",
    options: ["Полнота", "Точность", "Популярность отчёта", "Своевременность"],
    correct: 2
  },

  {
    type: "open",
    text: "Как называется процесс извлечения, преобразования и загрузки данных в хранилище? (аббревиатура)",
    answers: ["etl", "etl процесс", "extract transform load", "извлечение преобразование загрузка"]
  },
  {
    type: "open",
    text: "Как называется язык запросов к реляционным базам данных?",
    answers: ["sql", "structured query language", "язык sql"]
  },
  {
    type: "open",
    text: "Как называется таблица в схеме «звезда», в которой хранятся числовые метрики событий?",
    answers: ["таблица фактов", "фактовая таблица", "факты", "таблица факта"]
  },
  {
    type: "open",
    text: "Какая агрегатная функция SQL возвращает сумму значений?",
    answers: ["sum", "сумма", "функция sum", "sum()"]
  },
  {
    type: "open",
    text: "Как в курсе называется метрика доли дефектных возвратов?",
    answers: ["defrate", "def rate", "доля дефектных возвратов", "дефектный рейт", "дефект рейт"]
  },
  {
    type: "open",
    text: "Как называется элемент дашборда, позволяющий выбрать месяц, страну или категорию?",
    answers: ["фильтр", "срез", "фильтр данных", "слайсер"]
  },
  {
    type: "open",
    text: "Как называется подход, при котором данные сначала загружаются в хранилище, а преобразования выполняются уже внутри него? (аббревиатура)",
    answers: ["elt", "extract load transform", "загрузка преобразование"]
  },
  {
    type: "open",
    text: "Как называется схема модели данных с нормализованными, разветвлёнными измерениями?",
    answers: ["снежинка", "схема снежинка", "snowflake", "схема снежинки"]
  },

  {
    type: "match",
    text: "Сопоставьте термин и его определение.",
    pairs: [
      ["BI", "Совокупность инструментов и практик анализа данных"],
      ["DWH", "Централизованное хранилище истории с едиными правилами"],
      ["ETL", "Извлечение, преобразование и загрузка данных"],
      ["KPI", "Метрика, привязанная к цели и имеющая пороги"]
    ],
    variants: [
      "Извлечение, преобразование и загрузка данных",
      "Метрика, привязанная к цели и имеющая пороги",
      "Совокупность инструментов и практик анализа данных",
      "Централизованное хранилище истории с едиными правилами"
    ]
  },
  {
    type: "match",
    text: "Сопоставьте инструмент и его класс.",
    pairs: [
      ["Apache Superset", "BI-визуализация"],
      ["Apache Airflow", "Планирование и оркестрация загрузки данных"],
      ["ClickHouse", "Хранилище данных"],
      ["SQL", "Язык запросов к реляционным базам"]
    ],
    variants: [
      "Хранилище данных",
      "Язык запросов к реляционным базам",
      "BI-визуализация",
      "Планирование и оркестрация загрузки данных"
    ]
  },
  {
    type: "match",
    text: "Сопоставьте тип диаграммы и задачу, которую он решает.",
    pairs: [
      ["Линейный график", "Динамика во времени"],
      ["Столбчатая диаграмма", "Сравнение категорий"],
      ["Круговая диаграмма", "Доли при 2–4 категориях"],
      ["Точечная диаграмма", "Связь между двумя числовыми показателями"],
      ["Карточка KPI", "Одно ключевое значение"]
    ],
    variants: [
      "Сравнение категорий",
      "Одно ключевое значение",
      "Динамика во времени",
      "Связь между двумя числовыми показателями",
      "Доли при 2–4 категориях"
    ]
  },
  {
    type: "match",
    text: "Сопоставьте этап жизненного цикла BI-решения и его содержание.",
    pairs: [
      ["Анализ требований", "Определить вопросы, на которые должны отвечать данные"],
      ["Проектирование", "Спроектировать модель данных и состав дашборда"],
      ["Разработка", "Построить ETL, витрины и расчёт метрик"],
      ["Внедрение", "Обучить пользователей и настроить права доступа"],
      ["Поддержка", "Обновлять данные и развивать отчёт"]
    ],
    variants: [
      "Построить ETL, витрины и расчёт метрик",
      "Обновлять данные и развивать отчёт",
      "Определить вопросы, на которые должны отвечать данные",
      "Обучить пользователей и настроить права доступа",
      "Спроектировать модель данных и состав дашборда"
    ]
  },
  {
    type: "match",
    text: "Сопоставьте ошибку в отчёте и способ её устранения.",
    pairs: [
      ["Среднее средних", "Делить сумму на сумму, а не усреднять проценты"],
      ["Обрезанная ось значений", "Начинать ось столбчатой диаграммы с нуля"],
      ["Устаревшие данные", "Показывать время обновления и настроить оповещение"],
      ["Перегруженный дашборд", "Оставить 5–7 ключевых элементов"]
    ],
    variants: [
      "Показывать время обновления и настроить оповещение",
      "Оставить 5–7 ключевых элементов",
      "Делить сумму на сумму, а не усреднять проценты",
      "Начинать ось столбчатой диаграммы с нуля"
    ]
  },
  {
    type: "match",
    text: "Сопоставьте роль в BI-команде и её основную обязанность.",
    pairs: [
      ["Бизнес-заказчик", "Формулирует вопрос и принимает решение"],
      ["BI-аналитик", "Переводит вопрос в метрики и проверяет цифры"],
      ["Инженер данных", "Строит ETL и поддерживает хранилище"],
      ["Владелец метрики", "Утверждает определение показателя"]
    ],
    variants: [
      "Утверждает определение показателя",
      "Строит ETL и поддерживает хранилище",
      "Формулирует вопрос и принимает решение",
      "Переводит вопрос в метрики и проверяет цифры"
    ]
  },

  {
    type: "sequence",
    text: "Расположите этапы жизненного цикла BI-решения в правильном порядке.",
    items: [
      { text: "Разработка", n: 3 },
      { text: "Анализ требований", n: 1 },
      { text: "Поддержка и развитие", n: 6 },
      { text: "Проектирование", n: 2 },
      { text: "Внедрение", n: 5 },
      { text: "Визуализация", n: 4 }
    ]
  },
  {
    type: "sequence",
    text: "Расположите звенья пути данных от источника до пользователя.",
    items: [
      { text: "Витрины данных", n: 4 },
      { text: "Источники данных", n: 1 },
      { text: "BI-платформа и дашборды", n: 5 },
      { text: "ETL или ELT", n: 2 },
      { text: "Хранилище данных", n: 3 }
    ]
  },
  {
    type: "sequence",
    text: "Расположите части SQL-запроса в логическом порядке выполнения.",
    items: [
      { text: "GROUP BY", n: 3 },
      { text: "SELECT", n: 5 },
      { text: "FROM", n: 1 },
      { text: "ORDER BY", n: 6 },
      { text: "WHERE", n: 2 },
      { text: "HAVING", n: 4 }
    ]
  },
  {
    type: "sequence",
    text: "Расположите шаги создания дашборда в правильном порядке.",
    items: [
      { text: "Построить графики", n: 4 },
      { text: "Определить вопросы пользователей", n: 1 },
      { text: "Проверить расчёты", n: 6 },
      { text: "Выбрать метрики и правила расчёта", n: 2 },
      { text: "Добавить фильтры и пояснения", n: 5 },
      { text: "Подготовить витрину данных", n: 3 }
    ]
  },
  {
    type: "sequence",
    text: "Расположите этапы анализа данных в правильном порядке.",
    items: [
      { text: "Визуализация", n: 4 },
      { text: "Очистка данных", n: 1 },
      { text: "Формулировка выводов", n: 5 },
      { text: "Исследование и проверка качества", n: 2 },
      { text: "Расчёт метрик", n: 3 }
    ]
  },
  {
    type: "sequence",
    text: "Расположите действия при обнаружении аномалии в правильном порядке.",
    items: [
      { text: "Найти причину", n: 3 },
      { text: "Заметить отклонение", n: 1 },
      { text: "Зафиксировать результат", n: 5 },
      { text: "Проверить корректность данных", n: 2 },
      { text: "Устранить причину", n: 4 }
    ]
  }
];

var typeNames = {
  single: "Выбор одного ответа",
  open: "Краткий открытый ответ",
  match: "Сопоставление",
  sequence: "Последовательность"
};

var form = document.getElementById("testForm");
var resultPanel = document.getElementById("resultPanel");
var submitBtn = document.getElementById("submitTest");
var resetBtn = document.getElementById("resetTest");
var retakeBtn = document.getElementById("retakeTest");
var checked = false;

function makeQuestion(q, number) {
  var html = '<div class="question" data-index="' + (number - 1) + '">';
  html += '<div class="q-head">';
  html += '<div class="q-title"><span class="q-num">' + number + '.</span> ' + q.text;
  html += '<span class="q-type">' + typeNames[q.type] + '</span></div>';
  html += '</div>';

  if (q.type === "single") {
    html += '<div class="options">';
    for (var i = 0; i < q.options.length; i++) {
      html += '<label class="option" data-option="' + i + '">';
      html += '<input type="radio" name="q' + number + '" value="' + i + '">';
      html += q.options[i] + '</label>';
    }
    html += '</div>';
  }

  if (q.type === "open") {
    html += '<input class="open-answer" type="text" placeholder="Введите ответ">';
  }

  if (q.type === "match") {
    for (var j = 0; j < q.pairs.length; j++) {
      html += '<div class="match-row" data-pair="' + j + '">';
      html += '<div class="match-term">' + q.pairs[j][0] + '</div>';
      html += '<select><option value="">-- выберите --</option>';
      for (var k = 0; k < q.variants.length; k++) {
        html += '<option value="' + q.variants[k] + '">' + q.variants[k] + '</option>';
      }
      html += '</select></div>';
    }
  }

  if (q.type === "sequence") {
    html += '<ul class="seq-list">';
    for (var m = 0; m < q.items.length; m++) {
      html += '<li class="seq-item">';
      html += '<span class="seq-pos">' + (m + 1) + '</span>';
      html += '<span class="seq-text" data-n="' + q.items[m].n + '">' + q.items[m].text + '</span>';
      html += '<span class="seq-buttons">';
      html += '<button type="button" data-dir="up">↑</button>';
      html += '<button type="button" data-dir="down">↓</button>';
      html += '</span></li>';
    }
    html += '</ul>';
  }

  html += '<div class="q-feedback" style="display:none"></div>';
  html += '</div>';
  return html;
}

function render() {
  var html = "";
  for (var i = 0; i < questions.length; i++) {
    html += makeQuestion(questions[i], i + 1);
  }
  form.innerHTML = html;

  var buttons = form.querySelectorAll(".seq-buttons button");
  for (var b = 0; b < buttons.length; b++) {
    buttons[b].onclick = moveItem;
  }

  var lists = form.querySelectorAll(".seq-list");
  for (var l = 0; l < lists.length; l++) {
    updatePositions(lists[l]);
  }

  checked = false;
  submitBtn.disabled = false;
  resultPanel.className = "result-panel";
}

function moveItem() {
  if (checked) {
    return;
  }
  var item = this.parentNode.parentNode;
  var list = item.parentNode;
  if (this.getAttribute("data-dir") === "up" && item.previousElementSibling) {
    list.insertBefore(item, item.previousElementSibling);
  }
  if (this.getAttribute("data-dir") === "down" && item.nextElementSibling) {
    list.insertBefore(item.nextElementSibling, item);
  }
  updatePositions(list);
}

function updatePositions(list) {
  var items = list.children;
  for (var i = 0; i < items.length; i++) {
    items[i].querySelector(".seq-pos").innerHTML = i + 1;
    items[i].querySelector('[data-dir="up"]').disabled = (i === 0);
    items[i].querySelector('[data-dir="down"]').disabled = (i === items.length - 1);
  }
}

function showFeedback(box, ok, text) {
  box.style.display = "block";
  box.className = "q-feedback " + (ok ? "fb-ok" : "fb-err");
  box.innerHTML = text;
}

function checkQuestion(q, number, box) {
  var card = box;

  if (q.type === "single") {
    var radios = card.querySelectorAll("input[type=radio]");
    var selected = null;
    for (var i = 0; i < radios.length; i++) {
      if (radios[i].checked) {
        selected = radios[i];
      }
    }
    var ok = selected && Number(selected.value) === q.correct;
    card.querySelector(".option[data-option='" + q.correct + "']").className = "option is-correct";
    if (selected && !ok) {
      card.querySelector(".option[data-option='" + selected.value + "']").className = "option is-wrong";
    }
    showFeedback(card.querySelector(".q-feedback"), ok,
      ok ? "Верно." : "Неверно. Правильный ответ: " + q.options[q.correct] + ".");
    return ok;
  }

  if (q.type === "open") {
    var input = card.querySelector(".open-answer");
    var value = input.value.toLowerCase().replace(/ё/g, "е").trim();
    var correct = false;
    for (var j = 0; j < q.answers.length; j++) {
      if (q.answers[j] === value) {
        correct = true;
      }
    }
    input.className = "open-answer " + (correct ? "is-correct" : "is-wrong");
    showFeedback(card.querySelector(".q-feedback"), correct,
      correct ? "Верно." : "Неверно. Правильный ответ: " + q.answers[0] + ".");
    return correct;
  }

  if (q.type === "match") {
    var rows = card.querySelectorAll(".match-row");
    var allOk = true;
    for (var r = 0; r < rows.length; r++) {
      var select = rows[r].querySelector("select");
      var pairOk = select.value === q.pairs[r][1];
      select.className = pairOk ? "is-correct" : "is-wrong";
      if (!pairOk) {
        allOk = false;
      }
    }
    showFeedback(card.querySelector(".q-feedback"), allOk,
      allOk ? "Верно." : "Неверно. Проверьте выделенные пары.");
    return allOk;
  }

  if (q.type === "sequence") {
    var items = card.querySelectorAll(".seq-item");
    var allRight = true;
    var rightOrder = [];
    for (var s = 0; s < items.length; s++) {
      var n = Number(items[s].querySelector(".seq-text").getAttribute("data-n"));
      if (n !== s + 1) {
        items[s].className = "seq-item is-wrong";
        allRight = false;
      } else {
        items[s].className = "seq-item is-correct";
      }
    }
    for (var t = 1; t <= q.items.length; t++) {
      for (var u = 0; u < q.items.length; u++) {
        if (q.items[u].n === t) {
          rightOrder.push(q.items[u].text);
        }
      }
    }
    showFeedback(card.querySelector(".q-feedback"), allRight,
      allRight ? "Верно." : "Неверно. Правильный порядок: " + rightOrder.join(" → ") + ".");
    return allRight;
  }

  return false;
}

function checkAll() {
  var score = 0;
  var wrong = [];
  var cards = form.querySelectorAll(".question");

  for (var i = 0; i < questions.length; i++) {
    if (checkQuestion(questions[i], i + 1, cards[i])) {
      score++;
    } else {
      wrong.push(i + 1);
    }
  }

  document.getElementById("scoreValue").innerHTML = score;
  document.getElementById("scoreMax").innerHTML = questions.length;

  var grade = document.getElementById("gradeBadge");
  var text = "";
  if (score >= 27) {
    grade.className = "grade g5";
    grade.innerHTML = "Отлично";
    text = "Материал усвоен хорошо, ошибок почти нет.";
  } else if (score >= 23) {
    grade.className = "grade g4";
    grade.innerHTML = "Хорошо";
    text = "Результат хороший. Стоит повторить темы, где были ошибки.";
  } else if (score >= 18) {
    grade.className = "grade g3";
    grade.innerHTML = "Удовлетворительно";
    text = "Результат удовлетворительный. Вернитесь к лекциям и практическим работам.";
  } else {
    grade.className = "grade g2";
    grade.innerHTML = "Неудовлетворительно";
    text = "Материал усвоен слабо. Пройдите лекции и практику ещё раз.";
  }
  document.getElementById("resultText").innerHTML = text;

  if (wrong.length === 0) {
    document.getElementById("wrongList").innerHTML = "Ошибок нет, все вопросы отвечены верно.";
  } else {
    document.getElementById("wrongList").innerHTML = "Вопросы с ошибками: " + wrong.join(", ") + ".";
  }

  resultPanel.className = "result-panel show";
  resultPanel.scrollIntoView();
}

form.onsubmit = function (event) {
  event.preventDefault();
  if (checked) {
    return;
  }
  checked = true;
  checkAll();

  var fields = form.querySelectorAll("input, select, button");
  for (var i = 0; i < fields.length; i++) {
    fields[i].disabled = true;
  }
  submitBtn.disabled = true;
};

resetBtn.onclick = function () {
  render();
  window.scrollTo(0, 0);
};

retakeBtn.onclick = function () {
  render();
  window.scrollTo(0, 0);
};

render();
