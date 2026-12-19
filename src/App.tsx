import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Menu, X, Play, Code2, Brain, GraduationCap, Laptop, MessageCircle, BookOpen, Check, ChevronDown, Instagram, Send, Youtube, Sparkles } from 'lucide-react'

const courses = [
  { title: 'Программирование на Python', tag: 'IT И ТЕХНОЛОГИИ', desc: 'Освой основы программирования и научись превращать идеи в работающие проекты.', image: '/images/python.webp', icon: Code2, level: 'Для начинающих' },
  { title: 'Философия и логика', tag: 'МЫШЛЕНИЕ', desc: 'Разбирайся в аргументах, задавай точные вопросы и выстраивай ясное мышление.', image: '/images/philosophy.webp', icon: Brain, level: 'Для любознательных' },
  { title: 'Мир TSVETBOSS', tag: 'О ШКОЛЕ', desc: 'Познакомься с подходом школы, преподавателем и направлениями обучения.', image: '/images/tsvetboss-hero.webp', icon: GraduationCap, level: 'Знакомство' },
]
const benefits = [
  { icon: Brain, title: 'Сложное — понятно', desc: 'Объясняем последовательно, на примерах и без лишней сложности.' },
  { icon: Laptop, title: 'Удобный онлайн-формат', desc: 'Учись там, где удобно: материалы доступны с компьютера и телефона.' },
  { icon: Code2, title: 'Практика и применение', desc: 'Закрепляй знания заданиями и пробуй применять их самостоятельно.' },
  { icon: MessageCircle, title: 'Поддержка на пути', desc: 'Можно задать вопрос и получить помощь по учебному материалу.' },
]
const steps = [
  ['01', 'Выбираешь направление', 'Определи тему, которая тебе интересна.'],
  ['02', 'Получаешь материалы', 'Открой уроки и учебные материалы онлайн.'],
  ['03', 'Учишься и практикуешься', 'Смотри уроки, выполняй задания и задавай вопросы.'],
  ['04', 'Развиваешь навыки', 'Закрепляй знания и двигайся к следующим целям.'],
]
const faqs = [
  ['Как проходит обучение?', 'Обучение строится вокруг тематических уроков и практических заданий. Конкретный формат зависит от выбранного курса.'],
  ['Можно ли заниматься с телефона?', 'Да. Сайт адаптирован для смартфонов, поэтому материалы можно просматривать на мобильном устройстве.'],
  ['Как получить доступ к курсам?', 'Оставь заявку через форму на сайте. Мы уточним интересующее направление и расскажем о доступных вариантах.'],
  ['Сколько длится обучение?', 'Продолжительность зависит от программы. Актуальная информация будет указана на странице конкретного курса.'],
  ['Есть ли практические задания?', 'В программе предусмотрены практические задания для закрепления изученного материала.'],
  ['Как связаться с преподавателем?', 'Напиши через Telegram или оставь заявку — контактные данные можно добавить в соответствующие ссылки сайта.'],
]
function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [faqOpen, setFaqOpen] = useState<number | null>(0)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', contact: '', course: 'Пока не определился' })
  const nav = [['Главная','#home'],['О школе','#about'],['Курсы','#courses'],['Как учимся','#steps'],['FAQ','#faq']]
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true) }
  return <div>
    <header className="header">
      <a className="brand" href="#home" aria-label="TSVETBOSS"><span>TSVET</span><b>BOSS</b><i>.</i></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>{nav.map(([label,href])=><a key={href} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}</nav>
      <a className="header-cta" href="#contact">Начать обучение <ArrowUpRight size={16}/></a>
      <button className="mobile-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Открыть меню">{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-glow"/>
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot"/> ОНЛАЙН-ШКОЛА НОВОГО ПОКОЛЕНИЯ</div>
          <h1>Знания.<br/><em>Мышление.</em><br/>Твой следующий<br/>уровень.</h1>
          <p className="hero-lead">TSVETBOSS — пространство, где сложное становится понятным, а интерес превращается в реальные навыки.</p>
          <div className="hero-actions"><a className="btn btn-red" href="#courses">Выбрать курс <ArrowUpRight size={18}/></a><a className="btn btn-ghost" href="#about"><span className="play"><Play size={12} fill="currentColor"/></span> Познакомиться со школой</a></div>
          <div className="hero-note"><span className="note-line"/> ОБУЧАЙСЯ. ДУМАЙ. СОЗДАВАЙ.</div>
        </div>
        <div className="hero-visual">
          <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
          <div className="hero-image-wrap"><img src="/images/tsvetboss-hero.webp" alt="Основатель онлайн-школы TSVETBOSS"/></div>
          <div className="hero-sticker"><Sparkles size={16}/><span>LEARN<br/>WITHOUT<br/>LIMITS</span></div>
          <div className="hero-caption"><span>TSVETBOSS</span><small>EDUCATION / DIGITAL / GROWTH</small></div>
        </div>
        <div className="hero-bottom"><span>01 / 04</span><span className="bottom-rule"/><span>ОТКРОЙ СВОИ ВОЗМОЖНОСТИ</span><span className="scroll-hint">SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="intro section" id="about">
        <div className="section-kicker">01 — ФИЛОСОФИЯ ШКОЛЫ</div>
        <div className="intro-grid">
          <h2>Учиться — значит<br/><span>становиться сильнее.</span></h2>
          <div className="intro-text"><p>Мы верим, что образование — это не просто набор фактов. Это умение задавать вопросы, видеть связи, мыслить самостоятельно и создавать новое.</p><p>TSVETBOSS объединяет технологии, логику и любознательность в одном образовательном пространстве.</p><a className="text-link" href="#courses">Исследовать направления <ArrowUpRight size={17}/></a></div>
        </div>
        <div className="benefit-grid">{benefits.map((b,i)=><motion.article className="benefit-card" key={b.title} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><div className="benefit-icon"><b.icon size={22}/></div><div className="card-index">0{i+1}</div><h3>{b.title}</h3><p>{b.desc}</p></motion.article>)}</div>
      </section>

      <section className="courses section" id="courses">
        <div className="section-top"><div><div className="section-kicker">02 — НАПРАВЛЕНИЯ</div><h2>Найди свою<br/><span>точку роста.</span></h2></div><p className="section-aside">Выбирай тему, которая зажигает интерес. Начни с одного направления — и двигайся дальше.</p></div>
        <div className="course-grid">{courses.map((c,i)=><motion.article className="course-card" key={c.title} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.1}}><div className="course-image"><img src={c.image} alt={c.title}/><span className="course-tag">{c.tag}</span><span className="course-arrow"><ArrowUpRight size={21}/></span></div><div className="course-body"><div className="course-meta"><span><c.icon size={15}/>{c.level}</span><span>TSVETBOSS / 0{i+1}</span></div><h3>{c.title}</h3><p>{c.desc}</p><a href="#contact" className="course-link">Узнать подробнее <ArrowUpRight size={17}/></a></div></motion.article>)}</div>
      </section>

      <section className="teacher section">
        <div className="teacher-image"><img src="/images/tsvetboss-hero.webp" alt="Основатель онлайн-школы TSVETBOSS"/><div className="teacher-image-label">THE MIND<br/>IS YOUR<br/><b>GREATEST TOOL.</b></div></div>
        <div className="teacher-copy"><div className="section-kicker">03 — ОСНОВАТЕЛЬ TSVETBOSS</div><h2>Твой проводник<br/>в мир <span>знаний.</span></h2><p className="teacher-quote">«Я создал TSVETBOSS, чтобы сделать обучение интересным, понятным и доступным».</p><p>Меня зовут Цветков. Моя задача — не просто передавать информацию, а помогать людям мыслить, развиваться и применять знания на практике.</p><p>Здесь ценят любознательность, ясность мысли и желание двигаться вперёд.</p><a className="btn btn-red" href="#contact">Связаться со мной <ArrowUpRight size={18}/></a></div>
      </section>

      <section className="steps section" id="steps">
        <div className="section-kicker">04 — ПУТЬ УЧЕНИКА</div><div className="section-top"><h2>От интереса<br/><span>к результату.</span></h2><p className="section-aside">Понятный маршрут, который помогает сосредоточиться на главном — твоём развитии.</p></div>
        <div className="steps-grid">{steps.map(([num,title,desc])=><div className="step" key={num}><div className="step-number">{num}<span/></div><h3>{title}</h3><p>{desc}</p></div>)}</div>
      </section>

      <section className="manifesto"><div className="manifesto-mark">“</div><p>Не просто запоминай.<br/><span>Понимай. Применяй. Создавай.</span></p><div className="manifesto-bottom">TSVETBOSS <span>— ОБРАЗОВАНИЕ С ХАРАКТЕРОМ</span></div></section>

      <section className="contact section" id="contact">
        <div className="contact-copy"><div className="section-kicker">05 — СДЕЛАЙ ПЕРВЫЙ ШАГ</div><h2>Готов начать<br/><span>своё развитие?</span></h2><p>Расскажи, что тебе интересно. Мы поможем сориентироваться и подобрать подходящее направление.</p><div className="contact-promise"><Check size={17}/> Никаких обязательств — просто знакомство</div></div>
        <form className="contact-form" onSubmit={submit}>
          {sent ? <div className="success"><div className="success-icon"><Check size={28}/></div><h3>Заявка подготовлена!</h3><p>Форма пока работает в демонстрационном режиме. Подключите Telegram, почту или CRM, чтобы получать реальные заявки.</p><button type="button" className="btn btn-red" onClick={()=>{setSent(false);setForm({name:'',contact:'',course:'Пока не определился'})}}>Отправить ещё одну</button></div> : <>
            <label>ТВОЁ ИМЯ<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Как к тебе обращаться?"/></label>
            <label>ТЕЛЕФОН ИЛИ TELEGRAM<input required value={form.contact} onChange={e=>setForm({...form,contact:e.target.value})} placeholder="@username или +7..."/></label>
            <label>ИНТЕРЕСУЮЩЕЕ НАПРАВЛЕНИЕ<select value={form.course} onChange={e=>setForm({...form,course:e.target.value})}><option>Пока не определился</option><option>Программирование на Python</option><option>Философия и логика</option><option>Другое направление</option></select></label>
            <button className="btn btn-red submit-btn" type="submit">Оставить заявку <ArrowUpRight size={18}/></button><small>Нажимая кнопку, ты соглашаешься на обработку персональных данных.</small>
          </>}
        </form>
      </section>

      <section className="faq section" id="faq"><div className="section-kicker">06 — ЕСТЬ ВОПРОСЫ?</div><div className="faq-grid"><h2>Давай<br/><span>разберёмся.</span></h2><div className="faq-list">{faqs.map(([q,a],i)=><div className={'faq-item '+(faqOpen===i?'faq-active':'')} key={q}><button onClick={()=>setFaqOpen(faqOpen===i?null:i)}><span>{q}</span><ChevronDown size={19}/></button>{faqOpen===i&&<p>{a}</p>}</div>)}</div></div></section>
    </main>
    <footer className="footer"><div className="footer-main"><a className="brand footer-brand" href="#home"><span>TSVET</span><b>BOSS</b><i>.</i></a><p>Образование, которое<br/>открывает новые возможности.</p><div className="footer-social"><a href="https://t.me/" aria-label="Telegram"><Send size={18}/></a><a href="#" aria-label="Instagram"><Instagram size={18}/></a><a href="#" aria-label="YouTube"><Youtube size={19}/></a></div></div><div className="footer-bottom"><span>© 2026 TSVETBOSS. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</span><a href="mailto:hello@tsvetboss.ru">HELLO@TSVETBOSS.RU</a><a href="#home">НАВЕРХ ↑</a></div></footer>
  </div>
}
export default App
