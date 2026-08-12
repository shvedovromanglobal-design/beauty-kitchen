import type { Metadata } from "next";
import services from "@/public/data/services.json";

export const metadata: Metadata = {
  title: "Beauty Kitchen — студия красоты в Comcity",
  description:
    "Маникюр, педикюр, брови, наращивание ресниц, перманентный макияж и уход за лицом в Beauty Kitchen. Comcity. Онлайн-запись ежедневно с 09:00 до 21:00.",
};

const bookingUrl = "https://widget.sonline.su/ru/services/?placeid=118603582";
const telegramUrl = "https://t.me/beautykitchenCC";
const mapUrl = "https://yandex.ru/maps/org/beauty_kitchen/151119118493/";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: "Beauty Kitchen",
  url: "https://beautykitchen-comcity.gitverse.site/",
  telephone: "+7 977 427-70-07",
  priceRange: "₽₽",
  image: "https://beautykitchen-comcity.gitverse.site/images/works/french-nails.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Киевское шоссе, 22-й километр, 6с1кА5, этаж −2",
    addressLocality: "Москва",
    addressCountry: "RU",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "21:00",
    },
  ],
  sameAs: [mapUrl, telegramUrl],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Новые услуги Beauty Kitchen",
    itemListElement: [
      services.brows.highlight,
      ...services.permanentMakeup.items,
    ].map((service) => ({
      "@type": "Offer",
      priceCurrency: "RUB",
      price: service.price.replace(/\D/g, ""),
      itemOffered: { "@type": "Service", name: service.name },
    })),
  },
};

const gallery = [
  ["/images/works/marble-nails.jpg", "Мраморный дизайн ногтей"],
  ["/images/works/french-nails.jpg", "Френч в нюдовых оттенках"],
  ["/images/studio/cosmetics.jpg", "Профессиональная косметика в студии"],
  ["/images/works/wine-nails.jpg", "Маникюр винного оттенка"],
  ["/images/works/nude-nails.jpg", "Нюдовый маникюр"],
  ["/images/studio/brushes.jpg", "Инструменты для ухода за лицом"],
  ["/images/works/dark-nails.jpg", "Тёмный маникюр"],
  ["/images/works/red-nails.jpg", "Красный маникюр"],
];

const reviews = [
  ["Нина К.", "Очень уютная студия, приятная атмосфера и внимательное отношение."],
  ["Мария Р.", "Аккуратная работа и красивый результат — именно то, что хотелось."],
  ["Анна Р.", "Удобное расположение в Comcity и действительно комфортный сервис."],
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Beauty Kitchen — наверх">
          <span className="brand-mark">BK</span>
          <span>
            <b>Beauty Kitchen</b>
            <small>студия красоты · Comcity</small>
          </span>
        </a>
        <nav aria-label="Основная навигация">
          <a href="#services">Услуги</a>
          <a href="#works">Работы</a>
          <a href="#route">Как пройти</a>
          <a href="#contacts">Контакты</a>
        </nav>
        <a className="button button-small" href={bookingUrl} target="_blank" rel="noreferrer">
          Записаться <Arrow />
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Маникюр · Педикюр · Уход за лицом · Брови и ресницы · Перманентный макияж</p>
          <h1>Красота, для которой <i>нашлось время</i></h1>
          <p className="hero-text">
            Студия красоты в Comcity с онлайн-записью и удобным графиком —
            выберите услугу и подходящее время за пару минут.
          </p>
          <div className="hero-actions">
            <a className="button" href={bookingUrl} target="_blank" rel="noreferrer">
              Выбрать время <Arrow />
            </a>
            <a className="text-link" href="tel:+79774277007">+7 977 427-70-07</a>
          </div>
          <div className="trust-row">
            <span><strong>4,9</strong> рейтинг на Яндексе</span>
            <span><strong>100+</strong> оценок гостей</span>
            <span><strong>09–21</strong> ежедневно</span>
          </div>
        </div>
        <div className="hero-visual">
          <img
            src="/images/works/french-nails.jpg"
            alt="Маникюр, выполненный в Beauty Kitchen"
            width="1200"
            height="1600"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero-note">
            <span>Хорошее место</span>
            <b>2026</b>
          </div>
        </div>
      </section>

      <section className="ticker" aria-label="Направления студии">
        <span>Маникюр</span><i>✦</i><span>Педикюр</span><i>✦</i><span>Уход за лицом</span><i>✦</i>
        <span>Брови</span><i>✦</i><span>Ресницы</span><i>✦</i><span>Перманентный макияж</span>
      </section>

      <section className="first-visit-offer" aria-label="Скидка на первое посещение">
        <span>Первое знакомство</span>
        <strong>−10%</strong>
        <p>на первое посещение до 31 декабря 2026 года</p>
        <a href={bookingUrl} target="_blank" rel="noreferrer">Получить скидку <Arrow /></a>
      </section>

      <section className="section intro" id="services">
        <div>
          <p className="eyebrow">Всё в одном месте</p>
          <h2>Соберите свой визит</h2>
        </div>
        <p>
          Можно прийти на одну процедуру или совместить услуги. График мастеров гибкий —
          актуальные окна всегда видны в онлайн-записи.
        </p>
      </section>

      <section className="featured-complexes section-narrow" aria-label="Комплексы Beauty Kitchen">
        {services.featuredComplexes.map((complex) => (
          <article className="complex-card" key={complex.id}>
            <p>{complex.eyebrow}</p>
            <h3>{complex.name}</h3>
            <div>
              <strong>{complex.price}</strong>
              <a href={bookingUrl} target="_blank" rel="noreferrer" aria-label={`Записаться на ${complex.name}`}>
                Записаться <Arrow />
              </a>
            </div>
          </article>
        ))}
      </section>

      <section className="price-grid section-narrow">
        {services.groups.map((group, index) => (
          <article className="price-card" key={group.id}>
            <div className="price-index">0{index + 1}</div>
            <p className="card-kicker">{group.lead}</p>
            <h3>{group.title}</h3>
            <div className="price-list">
              {group.items.map((item) => (
                <div className="price-row" key={item.id}>
                  <span>{item.name}</span><b>{item.price}</b>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="extras section-narrow" id="extras">
        <div>
          <h2>Дополнительно</h2>
        </div>
        <div className="extras-list">
          {services.extras.map((item) => (
            <div key={item.id}><span>{item.name}</span><b>{item.price}</b></div>
          ))}
        </div>
      </section>

      <section className="face-section" id="face">
        <div className="section face-heading">
          <div>
            <p className="eyebrow light">{services.faceCare.eyebrow}</p>
            <h2>{services.faceCare.title}</h2>
          </div>
          <p>{services.faceCare.description}</p>
        </div>
        <div className="ritual-scroller">
          {services.faceCare.items.map((ritual) => (
            <article className="ritual-card" key={ritual.id}>
              <img src={ritual.image} alt={`Комплекс ухода «${ritual.name}»`} width="900" height="1200" loading="lazy" decoding="async" />
              <div>
                <span>{services.faceCare.duration} · {services.faceCare.price}</span>
                <h3>{ritual.name}</h3>
                <p>{ritual.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="brow-section section-narrow" id="brows">
        <div className="brow-heading">
          <p className="eyebrow">{services.brows.eyebrow}</p>
          <h2>{services.brows.title}</h2>
        </div>
        <article className="service-highlight">
          <div>
            <p className="card-kicker">{services.brows.highlight.master}</p>
            <h3>{services.brows.highlight.name}</h3>
            <p>{services.brows.highlight.description}</p>
          </div>
          <div className="service-highlight-action">
            <strong>{services.brows.highlight.price}</strong>
            <a className="text-link" href={bookingUrl} target="_blank" rel="noreferrer">
              Выбрать время <Arrow />
            </a>
          </div>
        </article>
        <article className="price-card brow-price-card">
          <p className="card-kicker">{services.brows.lead}</p>
          <div className="price-list">
            {services.brows.items.map((item) => (
              <div className="price-row" key={item.id}>
                <span>{item.name}</span><b>{item.price}</b>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="permanent-section" id="permanent">
        <div className="section permanent-layout">
          <div className="permanent-copy">
            <p className="eyebrow light">{services.permanentMakeup.eyebrow}</p>
            <h2>{services.permanentMakeup.title}</h2>
            <p>{services.permanentMakeup.description}</p>
            <div className="permanent-meta">
              <span>{services.permanentMakeup.duration}</span>
              <span>{services.permanentMakeup.master}</span>
            </div>
          </div>
          <article className="permanent-card">
            <p className="card-kicker">{services.permanentMakeup.lead}</p>
            <div className="price-list">
              {services.permanentMakeup.items.map((item) => (
                <div className="price-row" key={item.id}>
                  <span>{item.name}</span><b>{item.price}</b>
                </div>
              ))}
            </div>
            <a className="button button-light" href={bookingUrl} target="_blank" rel="noreferrer">
              Записаться онлайн <Arrow />
            </a>
          </article>
        </div>
      </section>

      <section className="section studio-story" id="studio">
        <div className="video-frame">
          <video autoPlay muted loop playsInline preload="metadata" poster="/images/studio/plants.jpg">
            <source src="/media/studio.mp4" type="video/mp4" />
          </video>
          <span>Beauty Kitchen изнутри</span>
        </div>
        <div className="story-copy">
          <p className="eyebrow">Атмосфера студии</p>
          <h2>Beauty Kitchen изнутри</h2>
          <a className="text-link" href={bookingUrl} target="_blank" rel="noreferrer">Посмотреть расписание <Arrow /></a>
        </div>
      </section>

      <section className="works section" id="works">
        <div className="works-heading">
          <div>
            <p className="eyebrow">Работы и атмосфера</p>
            <h2>Сделано в Beauty Kitchen</h2>
          </div>
          <a className="text-link" href={telegramUrl} target="_blank" rel="noreferrer">Больше в Telegram <Arrow /></a>
        </div>
        <div className="gallery">
          {gallery.map(([src, alt], index) => (
            <figure className={`gallery-item gallery-${index + 1}`} key={src}>
              <img src={src} alt={alt} width="1200" height="1200" loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>
      </section>

      <section className="reviews section-narrow">
        <div className="review-summary">
          <p className="eyebrow">Говорят гости</p>
          <div><strong>4,9</strong><span>★★★★★</span></div>
          <p>на основе более 100 оценок в Яндекс Картах</p>
          <a className="text-link" href={mapUrl} target="_blank" rel="noreferrer">Все отзывы <Arrow /></a>
        </div>
        <div className="review-list">
          {reviews.map(([name, text]) => (
            <blockquote key={name}>
              <p>«{text}»</p>
              <cite>{name} · Яндекс Карты</cite>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="route-section section" id="route">
        <div className="route-heading">
          <p className="eyebrow">Как нас найти</p>
          <h2>Beauty Kitchen<br />внутри Comcity</h2>
          <p>
            Студия находится в корпусе А5 на этаже −2. От метро «Румянцево» —
            около 590 метров пешком.
          </p>
        </div>
        <div className="route-card">
          <ol>
            <li>
              <span>01</span>
              <div><b>Откройте маршрут</b><p>Яндекс Карты приведут к нужному корпусу Comcity.</p></div>
            </li>
            <li>
              <span>02</span>
              <div><b>Найдите корпус А5</b><p>Адрес: Киевское шоссе, 22-й километр, 6с1кА5.</p></div>
            </li>
            <li>
              <span>03</span>
              <div><b>Спуститесь на этаж −2</b><p>Если понадобится помощь, позвоните администратору.</p></div>
            </li>
          </ol>
          <div className="route-actions">
            <a className="button" href={mapUrl} target="_blank" rel="noreferrer">Открыть маршрут <Arrow /></a>
            <a className="text-link" href="tel:+79774277007">+7 977 427-70-07</a>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contacts">
        <div className="contact-copy">
          <p className="eyebrow light">Ждём вас</p>
          <h2>Beauty Kitchen<br />в Comcity</h2>
          <a className="address" href={mapUrl} target="_blank" rel="noreferrer">
            Киевское шоссе, 22-й километр,<br />6с1кА5, этаж −2 <Arrow />
          </a>
          <div className="contact-details">
            <div><span>График</span><b>Ежедневно, 09:00–21:00</b></div>
            <div><span>Телефон</span><a href="tel:+79774277007">+7 977 427-70-07</a></div>
            <div><span>Оплата</span><b>Карта, наличные, QR и СБП</b></div>
          </div>
          <div className="contact-actions">
            <a className="button button-light" href={bookingUrl} target="_blank" rel="noreferrer">Записаться онлайн <Arrow /></a>
            <a className="button button-outline" href={telegramUrl} target="_blank" rel="noreferrer">Telegram-канал <Arrow /></a>
          </div>
        </div>
        <div className="contact-image">
          <img src="/images/studio/gold-plant.jpg" alt="Интерьер Beauty Kitchen" loading="lazy" />
        </div>
      </section>

      <footer>
        <a className="brand brand-footer" href="#top">
          <span className="brand-mark">BK</span>
          <span><b>Beauty Kitchen</b><small>студия красоты · Comcity</small></span>
        </a>
        <p>Цены актуальны по материалам студии. Итоговая стоимость зависит от выбранной услуги.</p>
        <span>© 2026 Beauty Kitchen</span>
      </footer>

      <a className="mobile-booking" href={bookingUrl} target="_blank" rel="noreferrer">
        Записаться онлайн <Arrow />
      </a>
    </main>
  );
}
