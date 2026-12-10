// Посмотри в окно — переключение вида

const windowEl = document.getElementById("window");
const caption = document.getElementById("viewer-caption");
const notesList = document.getElementById("notes-list");

const CITIES = {
  ekb: {
    name: "Екатеринбург",
    notes: [
      "Трамвайная остановка в двух минутах ходьбы.",
      "Булочная открывается в семь утра.",
      "Во дворе есть площадка и велопарковка.",
    ],
    text: {
      morning: "во дворе пусто, дворник посыпает дорожку песком",
      day: "во дворе играют дети, работает кофейня на углу",
      evening: "в окнах соседних домов зажигается свет, у подъезда разговаривают соседи",
      night: "фонарь у подъезда горит, мимо проехала машина",
    },
  },
  spb: {
    name: "Санкт-Петербург",
    notes: [
      "Набережная канала в трёх минутах ходьбы.",
      "Во дворе-колодце слышно эхо шагов.",
      "Дождь идёт примерно двести дней в году.",
    ],
    text: {
      morning: "моросит дождь, прохожие идут под зонтами",
      day: "дождь не прекращается, по брусчатке бегут ручьи",
      evening: "фонари отражаются в мокром асфальте",
      night: "у подъезда дежурит машина с включёнными фарами",
    },
  },
  nsk: {
    name: "Новосибирск",
    notes: [
      "Во дворе каток, залитый управляющей компанией.",
      "Остановка автобуса сразу за углом.",
      "Зимой двор чистят с шести утра.",
    ],
    text: {
      morning: "идёт снег, двор уже расчищен",
      day: "дети лепят снеговика у качелей",
      evening: "в окнах горит свет, снег продолжается",
      night: "фонарь освещает нетронутый снег во дворе",
    },
  },
};

let city = "ekb";
let time = "day";

function setPressed(group, key, value) {
  document.querySelectorAll(`.chip[data-${key}]`).forEach((chip) => {
    chip.setAttribute("aria-pressed", String(chip.dataset[key] === value));
  });
}

function render() {
  windowEl.dataset.city = city;
  windowEl.dataset.time = time;
  caption.textContent = `${CITIES[city].name}, ${timeLabel()}: ${CITIES[city].text[time]}`;

  notesList.replaceChildren(
    ...CITIES[city].notes.map((note) => {
      const item = document.createElement("li");
      item.className = "notes__item";
      item.textContent = note;
      return item;
    })
  );

  setPressed("city", "city", city);
  setPressed("time", "time", time);
}

function timeLabel() {
  return {
    morning: "утро",
    day: "день",
    evening: "вечер",
    night: "ночь",
  }[time];
}

document.querySelectorAll(".chip[data-city]").forEach((chip) => {
  chip.addEventListener("click", () => {
    city = chip.dataset.city;
    render();
  });
});

document.querySelectorAll(".chip[data-time]").forEach((chip) => {
  chip.addEventListener("click", () => {
    time = chip.dataset.time;
    render();
  });
});

render();
