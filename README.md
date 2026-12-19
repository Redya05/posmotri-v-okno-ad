# Проект «Посмотри в окно»

Проект выполнен на основе стартового репозитория
[`yandex-praktikum/posmotri-v-okno-ad`](https://github.com/yandex-praktikum/posmotri-v-okno-ad).

## Что сделано

- В `scripts/script.js` переменная `BASE_URL` заменена на
  `https://v-content.ffapi.ru` (новый адрес API-сервера).
- В `styles/style.css` написаны стили по макету:
  - лейаут `.page` (1200px, flex-центрирование), `.content` (грид 711px + 399px,
    gap 30px, ширина 1140px), `.result`, `.content__details`;
  - видео `.result__video-container` 711×386 (`position: relative` для прелоадера
    и ошибки) и `.result__video` с `object-fit: cover`;
  - колонка карточек: `.content__list-container` 298px со скроллом,
    `.content__list` flex-колонка с gap 30px, `.content__list-item`,
    `.content__card-link` (текущая карточка `.content__card-link_current` —
    фон `#545050`), `.content__video-card`, `.content__video-card-title`
    (Oswald 30px, uppercase, ellipsis), `.content__video-card-description`
    (3 строки), `.content__video-card-thumbnail` 194×103;
  - заголовок `.title` (Oswald 75px / 0.94) и `.content__accent` (`#545050`);
  - форма `.search-form` (flex), `.search-form__fieldset`, `.search-form__fieldset-title`,
    `.search-form__textfield` (225×27, border-top/bottom 1px), `.search-form__label`,
    `.search-form__checkbox-list` (gap 15px), `.search-form__pseudo-checkbox`
    19×19 с заливкой 15×15 при `:checked`, `.visually-hidden`;
  - кнопки `.button` (34px, рамка 1px, шрифт 700), `.search-form__submit-button`
    194px внизу справа, `.more-button` на всю ширину контейнера;
  - состояния `:hover` (подчёркивание), `:active` (`#545050`),
    `:focus-visible` (обводка 1px `#fff`), курсор pointer;
  - `.error` и `.preloader` позиционируются внутри `.result__video-container`
    и `.content__list-container` (у них `position: relative`).
- HTML-разметка и имена классов взяты из заготовки без изменений.

[Открыть сайт](https://redya05.github.io/posmotri-v-okno-ad/)

## Запуск

Откройте `index.html` через локальный сервер (ES-модули и запросы к API не
работают по `file://`):

```bash
python -m http.server 8000
```
