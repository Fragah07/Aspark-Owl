[index.html](https://github.com/user-attachments/files/28557243/index.html)
# aspark-owl
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Aspark Owl — Электрический гиперкар</title>
  <link rel="stylesheet" href="style.css" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&family=Orbitron:wght@500;700;900&display=swap" rel="stylesheet" />
</head>
<body>
  <!-- Шапка -->
  <header class="nav">
    <div class="nav__logo">ASPARK</div>
    <nav class="nav__links">
      <a href="#hero">Главная</a>
      <a href="#specs">Характеристики</a>
      <a href="#about">О нас</a>
      <a href="#privacy">Конфиденциальность</a>
      <a href="#shop">Покупки</a>
      <button id="shareBtn" class="nav__share" title="Скопировать ссылку на сайт">🔗 Поделиться</button>
      <a href="#order" class="nav__cta">Заказать</a>
    </nav>
    <span id="copyToast" class="copy-toast">Ссылка скопирована ✓</span>
  </header>[script.js](https://github.com/user-attachments/files/28557257/script.js)
[style.css](https://github.com/user-attachments/files/28557267/style.css)

  <!-- Hero -->:root {
  --bg: #0a0a0d;
  --bg-2: #111118;
  --accent: #00e5ff;
  --accent-2: #ff2d55;
  --text: #f2f3f7;
  --muted: #8a8d99;
  --card: #16161f;
  --border: #23232f;
}

* { margin: 0; padding: 0; box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  font-family: 'Inter', system-ui, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  overflow-x: hidden;
}

/* Навигация */
.nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 6vw;
  background: rgba(10, 10, 13, 0.6);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--border);
}
.nav__logo {
  font-family: 'Orbitron', sans-serif;
  font-weight: 900;
  letter-spacing: 4px;
  font-size: 1.3rem;
}
.nav__links { display: flex; gap: 28px; align-items: center; }
.nav__links a {
  color: var(--muted);
  text-decoration: none;
  font-size: 0.92rem;
  transition: color .2s;
}
.nav__links a:hover { color: var(--text); }
.nav__cta {
  border: 1px solid var(--accent);
  color: var(--accent) !important;
  padding: 8px 18px;
  border-radius: 30px;
}
.nav__cta:hover { background: var(--accent); color: #000 !important; }
.nav__share {
  background: transparent;
  border: 1px solid var(--border);
  color: var(--muted);
  padding: 8px 16px;
  border-radius: 30px;
  font-family: inherit;
  font-size: .9rem;
  cursor: pointer;
  transition: border-color .2s, color .2s;
}
.nav__share:hover { border-color: var(--accent); color: var(--text); }

/* Тост "Скопировано" */
.copy-toast {
  position: fixed;
  top: 78px;
  left: 50%;
  transform: translate(-50%, -12px);
  background: var(--accent);
  color: #06060a;
  font-weight: 600;
  padding: 10px 22px;
  border-radius: 30px;
  z-index: 200;
  opacity: 0;
  pointer-events: none;
  transition: opacity .3s, transform .3s;
}
.copy-toast.show { opacity: 1; transform: translate(-50%, 0); }

/* Hero */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 0 6vw;
  overflow: hidden;
}
.hero__bg {
  position: absolute; inset: 0;
  background:
    radial-gradient(circle at 30% 20%, rgba(0,229,255,.18), transparent 45%),
    radial-gradient(circle at 75% 70%, rgba(255,45,85,.16), transparent 45%),
    linear-gradient(180deg, #07070a, #0a0a0d);
  z-index: -1;
}
.hero__bg::after {
  content: "";
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px);
  background-size: 60px 60px;
  mask-image: radial-gradient(circle at 50% 50%, #000, transparent 80%);
}
.hero__content { animation: fadeUp 1s ease both; }
.hero__eyebrow {
  color: var(--accent);
  letter-spacing: 3px;
  text-transform: uppercase;
  font-size: .8rem;
  margin-bottom: 14px;
}
.hero__title {
  font-family: 'Orbitron', sans-serif;
  font-weight: 900;
  font-size: clamp(3rem, 12vw, 8rem);
  line-height: 1;
  letter-spacing: 4px;
}
.hero__title span {
  background: linear-gradient(90deg, var(--accent), var(--accent-2));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.hero__subtitle {
  color: var(--muted);
  max-width: 540px;
  margin: 20px auto 36px;
  font-size: 1.1rem;
}
.hero__stats {
  display: flex;
  gap: clamp(20px, 6vw, 70px);
  justify-content: center;
  margin-bottom: 40px;
  flex-wrap: wrap;
}
.stat { display: flex; flex-direction: column; }
.stat__num {
  font-family: 'Orbitron', sans-serif;
  font-size: clamp(1.6rem, 5vw, 2.6rem);
  font-weight: 700;
  color: var(--accent);
}
.stat__label { color: var(--muted); font-size: .85rem; text-transform: uppercase; letter-spacing: 1px; }
.hero__scroll {
  position: absolute;
  bottom: 24px;
  font-size: 1.5rem;
  color: var(--muted);
  animation: bob 1.8s ease-in-out infinite;
}

/* Кнопки */
.btn {
  display: inline-block;
  padding: 14px 34px;
  border-radius: 40px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  border: none;
  font-size: 1rem;
  transition: transform .2s, box-shadow .2s;
}
.btn--primary {
  background: linear-gradient(90deg, var(--accent), var(--accent-2));
  color: #06060a;
}
.btn--primary:hover { transform: translateY(-3px); box-shadow: 0 12px 30px rgba(0,229,255,.25); }

/* Секции */
.section { padding: 110px 6vw; max-width: 1200px; margin: 0 auto; }
.section__title {
  font-family: 'Orbitron', sans-serif;
  font-size: clamp(1.8rem, 5vw, 2.8rem);
  text-align: center;
  margin-bottom: 12px;
}
.section__lead {
  color: var(--muted);
  text-align: center;
  max-width: 600px;
  margin: 0 auto 50px;
}

/* Specs grid */
.specs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 18px;
}
.spec-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 30px 20px;
  text-align: center;
  transition: transform .25s, border-color .25s;
}
.spec-card:hover { transform: translateY(-6px); border-color: var(--accent); }
.spec-card__val {
  font-family: 'Orbitron', sans-serif;
  font-size: 2rem;
  font-weight: 700;
  color: var(--accent);
}
.spec-card__key { color: var(--muted); font-size: .9rem; margin-top: 6px; }

/* Динамика */
.perf {
  background: var(--bg-2);
  padding: 110px 6vw;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}
.perf__inner { max-width: 800px; margin: 0 auto; }
.perf__bars { display: flex; flex-direction: column; gap: 24px; margin-top: 30px; }
.bar__head { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: .95rem; }
.bar__track { height: 14px; background: var(--card); border-radius: 10px; overflow: hidden; }
.bar__fill {
  height: 100%;
  width: 0;
  background: linear-gradient(90deg, var(--accent), var(--accent-2));
  border-radius: 10px;
  transition: width 1.4s cubic-bezier(.2,.8,.2,1);
}
.bar.in-view .bar__fill { width: var(--w); }

/* Галерея */
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
}
.gallery__item {
  position: relative;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid var(--border);
}
.gallery__art { height: 240px; transition: transform .5s; }
.gallery__item:hover .gallery__art { transform: scale(1.08); }
.art--1 { background: linear-gradient(135deg, #1a1a24, #00e5ff33), radial-gradient(circle at 70% 30%, #00e5ff44, transparent 60%); }
.art--2 { background: linear-gradient(135deg, #1a1a24, #ff2d5533), radial-gradient(circle at 30% 70%, #ff2d5544, transparent 60%); }
.art--3 { background: linear-gradient(135deg, #1a1a24, #7a5cff33), radial-gradient(circle at 50% 50%, #7a5cff44, transparent 60%); }
.gallery__item span {
  position: absolute;
  bottom: 16px; left: 18px;
  font-weight: 600;
  font-size: 1.05rem;
}

/* О нас */
.about-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
}
.about-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 28px;
  transition: border-color .25s, transform .25s;
}
.about-card:hover { border-color: var(--accent); transform: translateY(-6px); }
.about-card h3 { font-family: 'Orbitron', sans-serif; margin-bottom: 10px; color: var(--accent); }
.about-card p { color: var(--muted); }

/* Конфиденциальность */
.privacy { max-width: 760px; }
.privacy__list { list-style: none; display: flex; flex-direction: column; gap: 14px; }
.privacy__list li {
  background: var(--card);
  border: 1px solid var(--border);
  border-left: 3px solid var(--accent);
  border-radius: 12px;
  padding: 16px 20px;
  color: var(--text);
}
.privacy__note { color: var(--muted); margin-top: 22px; text-align: center; font-size: .9rem; }

/* Покупки */
.shop-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
}
.shop-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 18px;
  overflow: hidden;
  padding-bottom: 24px;
  text-align: center;
  transition: transform .25s, border-color .25s;
}
.shop-card:hover { transform: translateY(-6px); border-color: var(--accent); }
.shop-card__art { height: 170px; margin-bottom: 18px; }
.shop-card h3 { font-size: 1.15rem; margin-bottom: 6px; }
.shop-card__price {
  font-family: 'Orbitron', sans-serif;
  color: var(--accent);
  font-size: 1.3rem;
  margin-bottom: 16px;
}
.buy-btn { padding: 10px 26px; font-size: .95rem; }
.buy-btn.added { background: #1db954; color: #fff; }

/* Заказ */
.order { padding: 110px 6vw; background: var(--bg-2); border-top: 1px solid var(--border); }
.order__inner { max-width: 520px; margin: 0 auto; text-align: center; }
.order-form { display: flex; flex-direction: column; gap: 14px; margin-top: 10px; }
.order-form input, .order-form select {
  background: var(--card);
  border: 1px solid var(--border);
  color: var(--text);
  padding: 14px 16px;
  border-radius: 12px;
  font-size: 1rem;
  font-family: inherit;
}
.order-form input:focus, .order-form select:focus { outline: none; border-color: var(--accent); }
.order__msg { margin-top: 16px; color: var(--accent); min-height: 24px; }

/* Footer */
.footer { text-align: center; padding: 40px 6vw; color: var(--muted); font-size: .85rem; }

/* Анимации */
@keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
@keyframes bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(8px); } }

/* Появление секций */
.reveal { opacity: 0; transform: translateY(40px); transition: opacity .7s, transform .7s; }
.reveal.in-view { opacity: 1; transform: translateY(0); }

/* Мобильные */
@media (max-width: 720px) {
  .nav__links { gap: 14px; }
  .nav__links a:not(.nav__cta) { display: none; }
}

  <section id="hero" class="hero">
    <div class="hero__bg"></div>
    <div class="hero__content">
      <p class="hero__eyebrow">電気スーパーカー · Made in Japan</p>
      <h1 class="hero__title">ASPARK <span>OWL</span></h1>
      <p class="hero__subtitle">Электрический гиперкар, который ускоряется быстрее, чем вы успеваете моргнуть.</p>
      <div class="hero__stats">
        <div class="stat">
          <span class="stat__num" data-target="1.69" data-suffix=" с" data-decimals="2">0</span>
          <span class="stat__label">0–100 км/ч</span>
        </div>
        <div class="stat">
          <span class="stat__num" data-target="1985" data-suffix=" л.с.">0</span>
          <span class="stat__label">мощность</span>
        </div>
        <div class="stat">
          <span class="stat__num" data-target="413" data-suffix=" км/ч">0</span>
          <span class="stat__label">макс. скорость</span>
        </div>
      </div>
      <a href="#specs" class="btn btn--primary">Узнать больше</a>
    </div>
    <div class="hero__scroll">↓</div>
  </section>

  <!-- Характеристики -->
  <section id="specs" class="section">
    <h2 class="section__title">Технические характеристики</h2>
    <p class="section__lead">Четыре электромотора, карбоновый монокок и инженерия на грани возможного.</p>
    <div class="specs-grid">
      <div class="spec-card"><div class="spec-card__val">1985</div><div class="spec-card__key">Мощность, л.с.</div></div>
      <div class="spec-card"><div class="spec-card__val">2000</div><div class="spec-card__key">Крутящий момент, Н·м</div></div>
      <div class="spec-card"><div class="spec-card__val">4</div><div class="spec-card__key">Электродвигателя</div></div>
      <div class="spec-card"><div class="spec-card__val">64</div><div class="spec-card__key">Батарея, кВт·ч</div></div>
      <div class="spec-card"><div class="spec-card__val">450</div><div class="spec-card__key">Запас хода, км</div></div>
      <div class="spec-card"><div class="spec-card__val">1900</div><div class="spec-card__key">Масса, кг</div></div>
      <div class="spec-card"><div class="spec-card__val">AWD</div><div class="spec-card__key">Полный привод</div></div>
      <div class="spec-card"><div class="spec-card__val">50</div><div class="spec-card__key">Единиц в мире</div></div>
    </div>
  </section>

  <!-- Динамика -->
  <section id="perf" class="perf">
    <div class="perf__inner">
      <h2 class="section__title">Безумная динамика</h2>
      <p class="section__lead">Owl разгоняется до 100 км/ч за 1.69 секунды — это быстрее, чем болиды Формулы-1.</p>
      <div class="perf__bars">
        <div class="bar">
          <div class="bar__head"><span>Aspark Owl</span><span>1.69 с</span></div>
          <div class="bar__track"><div class="bar__fill" style="--w: 18%"></div></div>
        </div>
        <div class="bar">
          <div class="bar__head"><span>Rimac Nevera</span><span>1.85 с</span></div>
          <div class="bar__track"><div class="bar__fill" style="--w: 22%"></div></div>
        </div>
        <div class="bar">
          <div class="bar__head"><span>Tesla Roadster</span><span>1.99 с</span></div>
          <div class="bar__track"><div class="bar__fill" style="--w: 26%"></div></div>
        </div>
        <div class="bar">
          <div class="bar__head"><span>Bugatti Chiron</span><span>2.40 с</span></div>
          <div class="bar__track"><div class="bar__fill" style="--w: 40%"></div></div>
        </div>
      </div>
    </div>
  </section>

  <!-- Дизайн / галерея -->
  <section id="gallery" class="section">
    <h2 class="section__title">Дизайн</h2>
    <p class="section__lead">Сверхнизкий силуэт высотой 99 см и регулируемый клиренс для реальных дорог.</p>
    <div class="gallery">
      <div class="gallery__item">
        <div class="gallery__art art--1"></div>
        <span>Карбоновый монокок</span>
      </div>
      <div class="gallery__item">
        <div class="gallery__art art--2"></div>
        <span>Дверь-крылья</span>
      </div>
      <div class="gallery__item">
        <div class="gallery__art art--3"></div>
        <span>Активная аэродинамика</span>
      </div>
    </div>
  </section>

  <!-- О нас -->
  <section id="about" class="section">
    <h2 class="section__title">О нас</h2>
    <p class="section__lead">Aspark Co., Ltd — инженерная компания из Нагои, Япония.</p>
    <div class="about-grid">
      <div class="about-card">
        <h3>Миссия</h3>
        <p>Доказать, что электромобиль может быть самым быстрым и самым желанным автомобилем на планете.</p>
      </div>
      <div class="about-card">
        <h3>Инженерия</h3>
        <p>Карбоновый монокок, четыре электромотора и собственная система управления тягой, разработанная с нуля.</p>
      </div>
      <div class="about-card">
        <h3>Эксклюзивность</h3>
        <p>Всего 50 экземпляров в мире. Каждый Owl собирается вручную под конкретного владельца.</p>
      </div>
    </div>
  </section>

  <!-- Конфиденциальность -->
  <section id="privacy" class="perf">
    <div class="perf__inner privacy">
      <h2 class="section__title">Конфиденциальность</h2>
      <p class="section__lead">Мы уважаем ваши данные и используем их только для оформления заявки.</p>
      <ul class="privacy__list">
        <li>Данные форм (имя, email) применяются исключительно для связи по вашей заявке.</li>
        <li>Мы не передаём персональные данные третьим лицам без вашего согласия.</li>
        <li>Сайт не использует скрытые трекеры и не продаёт данные рекламодателям.</li>
        <li>Вы можете запросить удаление своих данных в любой момент.</li>
      </ul>
      <p class="privacy__note">Это демонстрационный сайт. Реальные данные не собираются и не хранятся.</p>
    </div>
  </section>

  <!-- Покупки -->
  <section id="shop" class="section">
    <h2 class="section__title">Покупки</h2>
    <p class="section__lead">Аксессуары и комплектации для владельцев Aspark Owl.</p>
    <div class="shop-grid">
      <div class="shop-card">
        <div class="shop-card__art art--1"></div>
        <h3>Зарядная станция</h3>
        <p class="shop-card__price">$12 000</p>
        <button class="btn btn--primary buy-btn">В корзину</button>
      </div>
      <div class="shop-card">
        <div class="shop-card__art art--2"></div>
        <h3>Карбоновый обвес</h3>
        <p class="shop-card__price">$48 000</p>
        <button class="btn btn--primary buy-btn">В корзину</button>
      </div>
      <div class="shop-card">
        <div class="shop-card__art art--3"></div>
        <h3>Эксклюзивный мерч</h3>
        <p class="shop-card__price">$650</p>
        <button class="btn btn--primary buy-btn">В корзину</button>
      </div>
    </div>
  </section>

  <!-- Заказ -->
  <section id="order" class="order">
    <div class="order__inner">
      <h2 class="section__title">Зарезервировать</h2>
      <p class="section__lead">Цена от $3 200 000. Производство ограничено 50 экземплярами.</p>
      <form class="order-form" id="orderForm">
        <input type="text" placeholder="Имя" required />
        <input type="email" placeholder="Email" required />
        <select required>
          <option value="" disabled selected>Цвет</option>
          <option>Carbon Black</option>
          <option>Pearl White</option>
          <option>Racing Red</option>
        </select>
        <button type="submit" class="btn btn--primary">Оставить заявку</button>
      </form>
      <p class="order__msg" id="orderMsg"></p>
    </div>
  </section>

  <footer class="footer">
    <p>© 2026 Aspark Owl — демонстрационный сайт. Не является официальным ресурсом Aspark Co., Ltd.</p>
  </footer>

  <script src="script.js"></script>
</body>
</html>
