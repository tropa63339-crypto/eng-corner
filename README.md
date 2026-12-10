# English Corner

Сайт школьного проекта «English Corner» (School-Lyceum No. 79, Astana, 2026).

Authors: Meruert Abdrakhmanova, Alan Raimbekov, 11 “V”. Supervisor: K.A. Eleukeshova.

## Что внутри

- `index.html` — весь сайт одной страницей: проблема, цель и гипотеза, оборудование, ИИ-чат, фото, калькулятор практики, результаты, аннотация EN/RU.
- `img/` — фотографии пробного рабочего места.
- `worker/worker.js` — необязательный прокси для Cloudflare, чтобы чат работал у всех без ввода ключа.

## Как опубликовать

Settings → Pages → Branch `main`, папка `/ (root)` → Save. Через 1–2 минуты сайт будет по адресу `https://tropa63339-crypto.github.io/eng-corner/`.

## ИИ-чат на GitHub

Чат отвечает через Claude API (модель `claude-opus-5-5`). Голос: микрофон работает в Chrome, Edge и Safari через распознавание речи браузера, ответы читает встроенный голос браузера.

**Вариант 1 — ключ в браузере (быстро, для своего ноутбука на защите).**
1. Создайте ключ на console.anthropic.com (нужен баланс: оплата за каждое сообщение).
2. Откройте сайт → в чате «AI settings» → вставьте ключ → Save.
Ключ хранится только в этом браузере и не попадает в репозиторий. Не вводите его на чужих устройствах.

**Вариант 2 — прокси (чат работает у всех посетителей без ключа).**
1. Создайте Worker на cloudflare.com и вставьте код из `worker/worker.js`.
2. В настройках Worker добавьте секрет `ANTHROPIC_API_KEY` и переменную `ALLOWED_ORIGIN` = `https://tropa63339-crypto.github.io`.
3. В `index.html` найдите `const EC_CONFIG={proxyUrl:''}` и вставьте адрес Worker, например `{proxyUrl:'https://eng-corner.ИМЯ.workers.dev'}`.
Все сообщения посетителей оплачиваются с вашего ключа — поставьте лимит расходов в console.anthropic.com.

Внутри Claude (ссылка claude.ai) чат работает через Claude без ключа.
