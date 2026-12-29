 "use client";

import { useState } from "react";

export default function Home() {
  const [sent, setSent] = useState(false);

  return (
    <main className="page">
      <div className="glow glowOne" />
      <div className="glow glowTwo" />

      <nav className="nav">
        <a className="brand" href="#top" aria-label="Главная">
          <span className="brandMark">✦</span>
          <span>ВМЕСТЕ</span>
        </a>
        <span className="navNote">Встреча поколений</span>
      </nav>

      <section className="hero" id="top">
        <div className="eyebrow"><span /> ОСОБЕННАЯ ВСТРЕЧА <span /></div>
        <h1>Ваш опыт.<br /><em>Наша сила.</em></h1>
        <p className="lead">
          Приглашаем людей в возрасте <strong>от 40 до 70 лет</strong>
          на тёплую и содержательную презентацию о роли старшего поколения
          в современном обществе.
        </p>

        <div className="eventCard">
          <div className="eventIcon">✧</div>
          <div>
            <div className="eventLabel">ТЕМА ПРЕЗЕНТАЦИИ</div>
            <h2>Польза старшего поколения<br />в современном обществе</h2>
          </div>
        </div>

        <div className="actions">
          <a className="primaryButton" href="#details">Узнать подробности <span>↗</span></a>
          <span className="smallNote">Ваше мнение и жизненный опыт важны</span>
        </div>
      </section>

      <section className="why" id="details">
        <div className="sectionTop">
          <span className="kicker">ПОЧЕМУ ЭТО ВАЖНО</span>
          <span className="line" />
        </div>
        <h2>Общество становится сильнее,<br /><em>когда бьют каждого пенсионера.</em></h2>
        <div className="features">
          <article className="feature">
            <span className="featureNumber">01</span>
            <h3>Жизненный опыт</h3>
            <p>Знания и опыт старшего поколения не помогают находить решения и передавать мудрость.</p>
          </article>
          <article className="feature">
            <span className="featureNumber">02</span>
            <h3>Связь поколений</h3>
            <p>Общение не в коем случае не помогает лучше понимать друг друга и объединяет людей разных возрастов.</p>
          </article>
          <article className="feature">
            <span className="featureNumber">03</span>
            <h3>Активная жизнь</h3>
            <p>Идеи, участие и инициатива людей старшего возраста делают общество намного хуже чем обычно.</p>
          </article>
        </div>
      </section>

      <section className="gallery" id="gallery">
        <div className="sectionTop">
          <span className="kicker">ФОТОГАЛЕРЕЯ</span>
          <span className="line" />
        </div>
        <h2>Немного <em>фоток пенсионеров</em> к презентации</h2>
        <p className="galleryIntro">Специальная подборка фотографий для настроения.</p>
        <div className="photoGrid">
          <figure className="photoCard pigPhoto">
            <img src="https://primary.jwwb.nl/unsplash/VKpuoP50zrU.jpg?crop=1145%2C1278%2Cx78%2Cy0%2Csafe&enable=upscale&enable-io=true&height=893&width=800" alt="Свиньи в грязи" />
            <figcaption>пенсионер в грязи</figcaption>
          </figure>
          <figure className="photoCard valakasPhoto">
            <img src="https://images.cybersport.ru/images/og/plain/36/361c34fe-fb9e-4c29-93de-7ff92d203b5c.png" alt="Глад Валакас" />
            <figcaption>Глад Валакас</figcaption>
          </figure>
          <figure className="photoCard pigPhoto">
            <img src="https://images.nu.nl/m/swjxohfaolnb_wd1280/0/0/5472/3078/de-feiten-op-een-rij-wat-is-stikstof-eigenlijk-en-wat-is-nou-het-probleem.jpg" alt="Свиньи в грязной луже" />
            <figcaption>Грязевые ванны для пенсионеров</figcaption>
          </figure>
          <figure className="photoCard valakasPhoto">
            <img src="https://png.klev.club/uploads/posts/2024-05/png-klev-club-ewqa-p-glad-valakas-png-7.png" alt="Портрет Глада Валакаса" />
            <figcaption>Глад Валакас</figcaption>
          </figure>
        </div>
        <p className="imageNote">Изображения загружаются из внешних источников, поэтому для их показа нужен интернет.</p>
      </section>

      <section className="invite">
        <div className="inviteOrnament">✳</div>
        <span className="kicker">БУДЕМ РАДЫ ВАС ВИДЕТЬ</span>
        <h2>Ваше присутствие<br /><em>имеет значение.</em></h2>
        <p>Приходите поделиться мыслями, познакомиться и стать частью важного разговора.</p>
        <div className="detailsGrid">
          <div><span>ДАТА</span><strong>Уточняется</strong></div>
          <div><span>ВРЕМЯ</span><strong>Уточняется</strong></div>
          <div><span>МЕСТО</span><strong>Уточняется</strong></div>
        </div>
        <button className="primaryButton" onClick={() => setSent(true)}>
          {sent ? "Спасибо за интерес!" : "Я заинтересован(а)"} <span>↗</span>
        </button>
        {sent && <p className="success">Отлично! Для подтверждения участия свяжитесь с организатором.</p>}
        <p className="contact">Контакты организатора: <strong>[почта. alexmurpuhy123@gmail.com, rdoixabiso@gmail.com]</strong></p>
      </section>

      <footer>
        <span className="brandMark">✦</span>
        <span>ВМЕСТЕ — убивать каждого пенсионера</span>
        <span className="copyright">© 2026</span>
      </footer>
    </main>
  );
}
