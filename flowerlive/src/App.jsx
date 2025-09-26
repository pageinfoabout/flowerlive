import './App.css'

const TELEGRAM_URL = 'https://t.me/ZHIZN_CVETKA'
const FALLBACK_IMG = 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1400&auto=format&fit=crop';
function setFallback(e) { e.currentTarget.src = FALLBACK_IMG; e.currentTarget.onerror = null; }

function Header() {
  return (
    <header className="section" aria-label="Header">
      <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:16}}>
        <div>
          <div className="badge">
            <span className="badge-heart">🩷</span>
            <span>Цветочный дом</span>
          </div>
          <h1 style={{fontSize:28}}>ЖИЗНЬ ЦВЕТКА🩷</h1>
        </div>
        <a className="btn" href={TELEGRAM_URL} target="_blank" rel="noreferrer">Заказать букет</a>
      </div>
    </header>
  )
}

function Catalog() {
  const items = [
    {
      title: 'Композиция в коробке «Алиса»',
      desc: 'Розовые цветы в белой вазе',
      price: '2 600 ₽',
      img: '/bouquet-alisa.jpeg',
    },
    {
      title: 'Композиция «Комплимент в стаканчике»',
      desc: 'Яркие жёлтые цветы',
      price: '1 200 ₽',
      img: '/compliment.jpeg',
    },
    {
      title: 'Букет «Лилиана»',
      desc: 'Белые цветы в розовом букете',
      price: '2 900 ₽',
      img: '/lilana.jpeg',
    },
    {
      title: 'Букет «Мирэль»',
      desc: 'Нежная композиция в пастельных оттенках',
      price: '3 400 ₽',
      img: '/mirel.jpg',
    },
  ]
  return (
    <section id="catalog" className="section" aria-label="Каталог">
      <div className="container">
        <h2 style={{marginBottom:12}}>Каталог букетов</h2>
        <p className="hero-subtitle" style={{marginBottom:20}}>Нежные композиции для самых тёплых чувств</p>
        <div className="catalog-grid">
          {items.map((x, i) => (
            <article key={i} className="card">
              <img className="card-media" src={x.img} alt={x.title} onError={setFallback} />
              <div className="card-body">
                <div className="card-title">{x.title}</div>
                <div className="card-desc">{x.desc}</div>
                <div className="card-price">{x.price}</div>
                <a className="btn" href={TELEGRAM_URL} target="_blank" rel="noreferrer">Заказать</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Info() {
  return (
    <section className="section">
      <div className="container info">
        <div className="info-grid">
          <div>
            <h2 style={{marginBottom:12}}>Новые поставки цветов</h2>
            <p>
              В преддверии праздника Дня Воспитателя у нас самые свежие композиции. 
              Подарите благодарность и тепло любимым педагогам.
            </p>
            <div style={{height:16}}/>
            <a className="btn" href={TELEGRAM_URL} target="_blank" rel="noreferrer">Выбрать букет</a>
          </div>
          <div className="hero-card" style={{padding:0}}>
            <img className="info-media" src="/info-flowers.jpg" alt="Свежие цветы и букеты" onError={setFallback} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Contacts() {
  return (
    <>
      <section className="section contacts" id="contacts">
        <div className="container">
          <h2 style={{marginBottom:10}}>Контакты</h2>
          <p style={{marginBottom:16}}>Заказать букет можно через наш аккаунт</p>
          <a className="btn tg-btn" href={TELEGRAM_URL} target="_blank" rel="noreferrer">Написать в Telegram</a>
        </div>
      </section>
      <footer>
        <div className="container">© {new Date().getFullYear()} ЖИЗНЬ ЦВЕТКА — с любовью к цветам</div>
      </footer>
    </>
  )
}

function Hero() {
  return (
    <section className="hero" aria-label="Hero">
      <div className="container hero-inner">
        <div>
          <h2 className="hero-title">Цветочный дом «ЖИЗНЬ ЦВЕТКА🩷»</h2>
          <p className="hero-subtitle">Цветочный дом ЖИЗНЬ ЦВЕТКА — искусство в каждом букете.</p>
          <div style={{height:16}}/>
          <a className="btn" href={TELEGRAM_URL} target="_blank" rel="noreferrer">Заказать букет</a>
        </div>
        <div className="hero-card">
          <img className="hero-img" src="/hero-flowers.jpg" alt="Нежные букеты в пастельных оттенках" onError={setFallback} />
        </div>
      </div>
    </section>
  )
}

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Catalog />
      <Info />
      <Contacts />
    </>
  )
}

export default App
