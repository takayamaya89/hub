/**
 * PROMPT HUB / Maya Galitskaya reference aesthetic
 * Poster-scale black-and-white layout, fuchsia sticker energy, lime technical markers,
 * and the existing Maya Galitskaya author mark around the practical club structure.
 */
import { useEffect, useState, type FormEvent, type PointerEvent } from "react";
import { trpc } from "@/lib/trpc";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ScrambleReveal } from "@/components/ScrambleReveal";
import { PriceCounter } from "@/components/PriceCounter";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Menu,
  Minus,
  Plus,
  Send,
  X,
} from "lucide-react";

const purchaseUrl = "https://sbsite.pro//prompt_590_1";
const telegramUrl = "https://t.me/+IKlptm0XPoswODAy";
const policyUrl = "https://course.takayamaya.ru/politics";
const contactPattern = /^(?:@[A-Za-z0-9_]{5,32}|[^\s@]+@[^\s@]+\.[^\s@]+|\+?[\d\s().-]{7,20})$/;

const navigation = [
  { label: "Что внутри", href: "#inside" },
  { label: "Обучение", href: "#learning" },
  { label: "Кому подходит", href: "#audience" },
  { label: "Как устроен", href: "#rhythm" },
  { label: "Навигатор", href: "#navigator" },
  { label: "Вопросы", href: "#faq" },
];

const clubSections = [
  {
    number: "01",
    title: "СТАРТ",
    text: "Здесь ты найдешь общую информацию о клубе и о том, как получить от него максимум.",
    accent: "orange",
  },
  {
    number: "02",
    title: "БОЛТАЛКА",
    text: "Пространство для вашего взаимодействия, общения и обратной связи — здесь ты можешь писать.",
    accent: "index",
  },
  {
    number: "03",
    title: "АНОНСЫ",
    text: "Здесь будут анонсы наших мероприятий, активностей и дайджесты прошедшей недели, чтобы ты был на одной волне и не упустил ничего важного.",
    accent: "dark",
  },
  {
    number: "04",
    title: "ЭФИРЫ",
    text: "Здесь записи всех эфиров нашего клуба с приглашёнными экспертами или лично с Майей Галицкой.",
    accent: "cream",
  },
  {
    number: "05",
    title: "МАРАФОНЫ / ЧЕЛЛЕНДЖИ",
    text: "Раз в месяц мы будем запускать активности для вас, нацеленные на закрепление ваших навыков работы с ИИ и нейросетями.",
    accent: "index",
  },
  {
    number: "06",
    title: "ВАКАНСИИ / ЗАКАЗЫ",
    text: "Здесь публикуются горячие вакансии и заказы. Здесь вы можете писать, если вам нужен сотрудник или исполнитель.",
    accent: "orange",
  },
  {
    number: "07",
    title: "КЕЙСЫ / РАБОТЫ УЧЕНИКОВ",
    text: "Здесь вы можете размещать ваши работы и кейсы.",
    accent: "cream",
  },
  {
    number: "08",
    title: "БАЗА ЗНАНИЙ",
    text: "Здесь собраны все супер мощные обучающие материалы, видео, инструкции и текущие тренды.",
    accent: "dark",
  },
  {
    number: "09",
    title: "БАЗА ПРОМПТОВ",
    text: "Самая мощная и крутая база промптов, которая постоянно пополняется.",
    accent: "orange",
  },
  {
    number: "10",
    title: "СВЯЗКИ НЕЙРОСЕТЕЙ / АВТОМАТИЗАЦИИ",
    text: "Здесь мы показаны самые мощные работающие связки, которые можно сразу применить на практике.",
    accent: "index",
  },
];

const workSteps = [
  {
    number: "01",
    title: "Находишь ориентир",
    text: "Не ищешь наугад: начинаешь с ветки «СТАРТ», навигатора и нужного формата внутри клуба.",
  },
  {
    number: "02",
    title: "Берёшь в работу",
    text: "Промпты, гайды, тренды и готовые связки помогают перейти от идеи к конкретному действию.",
  },
  {
    number: "03",
    title: "Разбираешь с людьми",
    text: "Обсуждаешь вопрос в Болталке, смотришь эфиры и сохраняешь практические находки в свой рабочий контекст.",
  },
  {
    number: "04",
    title: "Показываешь результат",
    text: "Делишься работой или кейсом, участвуешь в активностях и остаёшься в актуальном профессиональном поле.",
  },
];

const liveFormats = [
  {
    label: "Актуальные эфиры",
    title: "Разборы, которые остаются с тобой",
    text: "Записи эфиров с приглашёнными экспертами и лично с Майей Галицкой — для тех моментов, когда нужен не шум, а применимый разбор.",
    image: "/manus-storage/prompt-hub-signals_26195fff.jpg",
    dark: true,
  },
  {
    label: "База знаний",
    title: "Тренды — не просто новость",
    text: "Видео, инструкции и текущие тренды собраны так, чтобы их можно было быстро найти через навигатор и использовать в работе.",
    image: "/manus-storage/prompt-hub-knowledge_5924b8b5.jpg",
    dark: false,
  },
  {
    label: "Сообщество",
    title: "Практика не заканчивается на уроке",
    text: "Марафоны, челленджи, разборы работ, вакансии и заказы превращают знания в движение, а не в сохранённую ссылку.",
    image: "/manus-storage/prompt-hub-community_f76b2b59.jpg",
    dark: false,
  },
];

const reviews = [
  { image: "/manus-storage/review-01-first-lesson_25a8a316.jpg", label: "ПОСЛЕ ПЕРВОГО УРОКА", size: "tall" },
  { image: "/manus-storage/review-02-galiya_5cdc6467.jpg", label: "ПОНЯТНО И ДОСТУПНО", size: "portrait" },
  { image: "/manus-storage/review-03-anastasia_a4fd380c.jpg", label: "РЕШЕНИЕ ВОЙТИ В КЛУБ", size: "wide" },
  { image: "/manus-storage/review-04-venera_413244aa.jpg", label: "МОЖНО НАЧАТЬ С НУЛЯ", size: "portrait" },
  { image: "/manus-storage/review-05-marathon_2211c2c0.jpg", label: "ПРАКТИЧЕСКИЙ РЕЗУЛЬТАТ", size: "portrait" },
  { image: "/manus-storage/review-06-elena_7983d569.jpg", label: "ИНФОРМАЦИЯ, КОТОРАЯ ЭКОНОМИТ ВРЕМЯ", size: "wide" },
  { image: "/manus-storage/review-07-anna-result_960ba51c.jpg", label: "+10 000 В КАССЕ", size: "extra" },
  { image: "/manus-storage/review-08-material_57cc7ffc.jpg", label: "ПОДАЧА МАТЕРИАЛА", size: "extra" },
  { image: "/manus-storage/review-09-speaker_c93ef945.jpg", label: "ЭФИРЫ И ВДОХНОВЕНИЕ", size: "extra" },
  { image: "/manus-storage/review-10-prompts_75a21e77.jpg", label: "ПРОМПТЫ, КОТОРЫЕ ВОЗВРАЩАЮТ ДВИЖЕНИЕ", size: "extra" },
  { image: "/manus-storage/review-11-live_9f1680c6.jpg", label: "ЖИВЫЕ ЭФИРЫ", size: "extra" },
];

const pricingPlans = [
  {
    period: "1 месяц",
    price: "2 000 ₽",
    priceValue: 2000,
    note: "Чтобы зайти, разобраться и собрать первые рабочие связки.",
    tag: "СТАРТ",
  },
  {
    period: "3 месяца",
    price: "4 800 ₽",
    priceValue: 4800,
    discount: "−20%",
    note: "Чтобы внедрять постепенно и видеть, как практика складывается в систему.",
    tag: "СИСТЕМНО",
  },
  {
    period: "6 месяцев",
    price: "8 400 ₽",
    priceValue: 8400,
    discount: "−30%",
    note: "Чтобы не выпадать из обновлений, эфиров, задач и комьюнити.",
    tag: "В ПОТОКЕ",
  },
  {
    period: "12 месяцев",
    price: "14 400 ₽",
    priceValue: 14400,
    discount: "−40%",
    note: "Лучшие условия для тех, кто строит с ИИ долгую рабочую систему.",
    tag: "ЛУЧШЕЕ УСЛОВИЕ",
    featured: true,
  },
];

const faqs = [
  {
    question: "С чего начать внутри клуба?",
    answer:
      "Начни с ветки «СТАРТ»: там собрана общая информация о клубе и понятный маршрут, как получить от него максимум. В каждой ветке есть закреплённый пост-подсказка, поэтому не придётся разбираться наугад.",
  },
  {
    question: "Где искать обучающие материалы и тренды?",
    answer:
      "В «БАЗЕ ЗНАНИЙ» собраны обучение, видео, инструкции и текущие тренды. Для быстрого поиска есть навигатор и закреплённые посты, а новые материалы регулярно добавляются по мере обновлений в ИИ.",
  },
  {
    question: "Есть ли место для вопросов и общения?",
    answer:
      "Да, конечно. Внутри есть чаты и кураторы, а Майя лично отвечает на вопросы. Ты всегда можешь задать уточняющий вопрос, обсудить задачу и получить обратную связь по ходу работы.",
  },
  {
    question: "Можно ли показать свою работу или кейс?",
    answer:
      "Да. Для этого есть отдельная ветка «КЕЙСЫ / РАБОТЫ УЧЕНИКОВ»: там можно разместить результат, показать свою работу, получить поддержку сообщества и вдохновиться тем, что уже делают другие участники.",
  },
  {
    question: "Где следить за тем, что происходит сейчас?",
    answer:
      "Мы регулярно, несколько раз в неделю, публикуем новости, тренды, новинки и обновления в нейросетях. Всё приходит в отдельную ветку клуба и дополнительно дублируется в боте, поэтому ты не пропустишь важное.",
  },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="section-label">
      <span className="section-label-dot" />
      {children}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const reducedMotion = useReducedMotion();
  const heroPointerX = useMotionValue(0);
  const heroPointerY = useMotionValue(0);
  const heroX = useSpring(heroPointerX, { stiffness: 95, damping: 22, mass: 0.42 });
  const heroY = useSpring(heroPointerY, { stiffness: 95, damping: 22, mass: 0.42 });
  const [questionForm, setQuestionForm] = useState({ name: "", contact: "", question: "" });
  const [questionSent, setQuestionSent] = useState(false);
  const [contactError, setContactError] = useState("");
  const questionMutation = trpc.contact.sendQuestion.useMutation({
    onSuccess: () => {
      setQuestionSent(true);
      setQuestionForm({ name: "", contact: "", question: "" });
    },
  });

  const submitQuestion = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setQuestionSent(false);
    if (!contactPattern.test(questionForm.contact.trim())) {
      setContactError("Укажите Telegram (@username), e-mail или телефон.");
      return;
    }
    setContactError("");
    questionMutation.mutate(questionForm);
  };

  const updateHeroPointer = (event: PointerEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    heroPointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 18);
    heroPointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 16);
  };

  const resetHeroPointer = () => {
    heroPointerX.set(0);
    heroPointerY.set(0);
  };

  useEffect(() => {
    if (reducedMotion) return;

    document.documentElement.classList.add("motion-ready");
    const items = Array.from(document.querySelectorAll<HTMLElement>(".reveal-on-scroll"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8%", threshold: 0.12 },
    );

    items.forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, [reducedMotion]);

  return (
    <main className="prompt-hub-site">
      <header className="site-header">
        <a className="brand-lockup" href="#top" aria-label="PROMPT HUB — к началу страницы">
          <img
            src="/manus-storage/maya-galitskaya-logo_61234b6a.svg"
            alt=""
            className="brand-mark"
          />
          <span className="brand-wordmark">PROMPT<br />HUB</span>
        </a>

        <nav className="desktop-nav" aria-label="Основная навигация">
          {navigation.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-cta purchase-cta" href={purchaseUrl} target="_blank" rel="noreferrer">
          Войти от 2 000 ₽ <ArrowUpRight size={15} strokeWidth={2.6} />
        </a>

        <button
          className="menu-button"
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {menuOpen && (
          <nav className="mobile-nav" aria-label="Мобильная навигация">
            {navigation.map((item) => (
              <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href={purchaseUrl} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>
              Войти от 2 000 ₽ <ArrowUpRight size={17} />
            </a>
          </nav>
        )}
      </header>

      <motion.section
        className="hero"
        id="top"
        onPointerMove={updateHeroPointer}
        onPointerLeave={resetHeroPointer}
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.75, delay: 0.15 }}
      >
        <div className="hero-signal-field" aria-hidden="true">
          <span className="signal-scan" />
          <span className="signal-orbit signal-orbit-one" />
          <span className="signal-orbit signal-orbit-two" />
          <span className="signal-node signal-node-one" />
          <span className="signal-node signal-node-two" />
        </div>
        <motion.div
          className="hero-copy"
          initial={reducedMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="hero-kicker entry rise-1">
            <span className="kicker-pulse" />
            АКТУАЛЬНЫЙ КЛУБ ПРАКТИЧЕСКОГО ИИ
          </div>
          <p className="hero-brand entry rise-1"><ScrambleReveal text="PROMPT HUB" delay={650} /></p>
          <h1 className="entry rise-2">
            Не теряйся<br />
            <span>в потоке.</span>
          </h1>
          <p className="hero-lead entry rise-3">
            Работай с тем, что уже можно применить: база знаний, мастер-классы, тренды, гайды,
            разборы реальных задач, сильные связки и комьюнити — в одном живом пространстве.
          </p>
          <div className="hero-benefits entry rise-3" aria-label="Что даёт участие в PROMPT HUB">
            <span>Готовые связки под реальные задачи</span>
            <span>Обучение с нуля — без перегруза и хаоса</span>
            <span>Обновляемая база, а не курс в записи</span>
            <span>Эфиры, кейсы и люди для практики</span>
          </div>
          <div className="hero-community entry rise-4" aria-label="Размер закрытого сообщества">
            <strong>500+</strong>
            <span>участников уже внутри<br />закрытого сообщества</span>
          </div>
          <div className="hero-actions entry rise-4">
            <a className="button button-primary purchase-cta" href={purchaseUrl} target="_blank" rel="noreferrer">
              Войти в клуб от 2 000 ₽ <ArrowUpRight size={19} />
            </a>
            <a className="button button-text" href="#navigator">
              Смотреть навигатор <ArrowRight size={19} />
            </a>
          </div>
          <div className="hero-footnote entry rise-5">
            <span>СИСТЕМА, КОТОРАЯ ДВИЖЕТСЯ ВМЕСТЕ С ИИ</span>
            <span className="hero-line" />
          </div>
        </motion.div>

        <motion.div
          className="hero-visual entry rise-3"
          aria-label="Визуальный образ системы знаний PROMPT HUB"
          style={reducedMotion ? undefined : { x: heroX, y: heroY }}
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
        >
          <img className="hero-maya-photo" src="/manus-storage/maya-galitskaya-portrait_a5497f9f.png" alt="Майя Галицкая — автор PROMPT HUB" />
          <div className="visual-index index-top">
            <span>Индекс клуба</span>
            <strong>10</strong>
            <em>веток</em>
          </div>
          <div className="visual-index index-bottom">
            <span>В фокусе</span>
            <strong>LIVE</strong>
            <em>knowledge</em>
          </div>
          <div className="orange-route route-one" />
          <div className="orange-route route-two" />
          <div className="hero-index-tabs" aria-label="Ключевые категории PROMPT HUB">
            <span><b>01</b> БАЗА ЗНАНИЙ</span>
            <span><b>02</b> ПРОМПТЫ</span>
            <span><b>03</b> СВЯЗКИ</span>
          </div>
        </motion.div>
      </motion.section>

      <section className="ticker-wrap" aria-label="Форматы PROMPT HUB">
        <div className="ticker-track">
          <span>БАЗА ЗНАНИЙ</span>
          <i>✳</i>
          <span>БАЗА ПРОМПТОВ</span>
          <i>✳</i>
          <span>СВЯЗКИ И АВТОМАТИЗАЦИИ</span>
          <i>✳</i>
          <span>ЭФИРЫ И РАЗБОРЫ</span>
        </div>
      </section>

      <motion.section className="statement-section" id="inside" initial={reducedMotion ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}>
        <div className="statement-aside">
          <SectionLabel>НЕ ЕЩЁ ОДИН КУРС</SectionLabel>
          <p>Промпты, знания и люди — не по отдельности. Они работают как связанная среда.</p>
        </div>
        <div className="statement-main">
          <h2>Клуб, в который<br /><span>возвращаются</span> за следующим<br />рабочим ходом.</h2>
          <div className="statement-grid">
            <div className="statement-fact">
              <span>01</span>
              <p>Нужна задача — есть база промптов, гайды и работающие связки.</p>
            </div>
            <div className="statement-fact">
              <span>02</span>
              <p>Нужен контекст — есть тренды, эфиры и анонсы того, что важно сейчас.</p>
            </div>
            <div className="statement-fact">
              <span>03</span>
              <p>Нужна практика — есть активности, кейсы, заказы и пространство для диалога.</p>
            </div>
          </div>
          <a className="button button-ink statement-cta purchase-cta" href={purchaseUrl} target="_blank" rel="noreferrer">
            Забрать доступ к системе <ArrowUpRight size={18} />
          </a>
        </div>
      </motion.section>

      <motion.section className="learning-section" id="learning" initial={reducedMotion ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.72, ease: [0.23, 1, 0.32, 1] }}>
        <div className="learning-heading">
          <SectionLabel>ОБУЧЕНИЕ ВНУТРИ PROMPT HUB</SectionLabel>
          <h2>Большая база знаний.<br /><span>Можно начать с нуля.</span></h2>
          <p>Не нужно уже быть «продвинутым». Внутри есть понятный маршрут: от первых действий с ИИ до связок, автоматизаций и реальных задач.</p>
        </div>
        <div className="learning-path" aria-label="Как устроено обучение в PROMPT HUB">
          <article className="reveal-on-scroll learning-card"><span>01</span><h3>ПОНЯТЬ ОСНОВУ</h3><p>Разбираешься, какие нейросети нужны именно тебе и с чего начать без лишней теории.</p></article>
          <article className="reveal-on-scroll learning-card"><span>02</span><h3>ВЗЯТЬ ГОТОВОЕ</h3><p>Используешь промпты, инструкции и шаблоны из большой базы знаний.</p></article>
          <article className="reveal-on-scroll learning-card"><span>03</span><h3>ПРИМЕНИТЬ В ДЕЛЕ</h3><p>Собираешь рабочие связки, автоматизируешь задачи и разбираешь реальные кейсы.</p></article>
        </div>
        <div className="learning-callout">
          <strong>ОБУЧЕНИЕ С НУЛЯ + БАЗА, КОТОРАЯ РАСТЁТ ВМЕСТЕ С ИИ</strong>
          <a className="button button-lime purchase-cta" href={purchaseUrl} target="_blank" rel="noreferrer">Начать обучение от 2 000 ₽ <ArrowUpRight size={18} /></a>
        </div>
      </motion.section>

      <motion.section className="navigator-section" id="navigator" initial={reducedMotion ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.76, ease: [0.23, 1, 0.32, 1] }}>
        <div className="section-topline">
          <SectionLabel>НАВИГАТОР ПО КЛУБУ</SectionLabel>
          <p>Чтобы не потеряться, у каждого пространства есть роль. Выбирай ветку — и сразу понимаешь, куда идти дальше.</p>
        </div>

        <div className="navigator-grid">
          {clubSections.map((section) => (
            <article className={`nav-card nav-card-${section.accent} reveal-on-scroll nav-card-reveal`} key={section.number}>
              <div className="nav-card-head">
                <span>{section.number}</span>
                <ArrowUpRight size={19} strokeWidth={2.4} />
              </div>
              <h3>{section.title}</h3>
              <p>{section.text}</p>
              <div className="card-route"><span /> <small>ВНУТРИ PROMPT HUB</small></div>
            </article>
          ))}
        </div>
        <div className="navigator-cta">
          <span>БАЗА + СВЯЗКИ + ЭФИРЫ + КОМЬЮНИТИ</span>
          <a className="button button-lime purchase-cta" href={purchaseUrl} target="_blank" rel="noreferrer">
            Забрать доступ от 2 000 ₽ <ArrowUpRight size={19} />
          </a>
        </div>
      </motion.section>

      <section className="workflow-section" id="rhythm">
        <div className="workflow-heading">
          <SectionLabel>КЛУБ В РАБОТЕ</SectionLabel>
          <h2>От первого вопроса<br />до <span>своего кейса.</span></h2>
        </div>
        <div className="workflow-steps">
          {workSteps.map((step, index) => (
            <article className="work-step reveal-on-scroll work-step-reveal" key={step.number}>
              <div className="step-top">
                <span>{step.number}</span>
                {index < workSteps.length - 1 && <ArrowRight className="step-arrow" size={22} />}
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
        <a className="button button-dark workflow-cta purchase-cta" href={purchaseUrl} target="_blank" rel="noreferrer">
          Начать с готовых связок <ArrowUpRight size={18} />
        </a>
      </section>

      <motion.section className="challenge-section" initial={reducedMotion ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.72, ease: [0.23, 1, 0.32, 1] }}>
        <div className="challenge-intro">
          <SectionLabel>МАРАФОНЫ / ЧЕЛЛЕНДЖИ</SectionLabel>
          <h2>Раз в месяц —<br />новый <span>вызов.</span></h2>
          <p>Не просто смотришь материалы, а закрепляешь навыки работы с ИИ в реальных действиях. Внутри — активность, дедлайн, поддержка сообщества и повод показать результат.</p>
          <div className="challenge-sticker"><b>01 / МЕСЯЦ</b><span>ПРАКТИКА<br />ВМЕСТЕ</span></div>
        </div>
        <div className="challenge-main">
          <div className="challenge-topline"><span>ТВОЙ ПРАКТИЧЕСКИЙ РЕЖИМ</span><em>ПОБЕДИТЕЛЯМ — ЦЕННЫЕ ПРИЗЫ</em></div>
          <div className="challenge-cards">
            <article><span>01</span><h3>ВХОДИШЬ<br />В ТЕМУ</h3><p>Берёшь ежемесячную активность и понимаешь, что именно попробовать в своей задаче.</p></article>
            <article><span>02</span><h3>ДЕЛАЕШЬ<br />В ПРАКТИКЕ</h3><p>Применяешь ИИ и нейросети, чтобы навык не остался только в заметках.</p></article>
            <article><span>03</span><h3>ПОКАЗЫВАЕШЬ<br />РЕЗУЛЬТАТ</h3><p>Делишься работой, поддерживаешь ритм и можешь стать победителем челленджа.</p></article>
          </div>
          <a className="button button-challenge purchase-cta" href={purchaseUrl} target="_blank" rel="noreferrer">Войти в клуб и участвовать <ArrowUpRight size={18} /></a>
        </div>
      </motion.section>

      <motion.section className="audience-section" id="audience" initial={reducedMotion ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.72, ease: [0.23, 1, 0.32, 1] }}>
        <div className="audience-heading">
          <SectionLabel>КОМУ ПОДХОДИТ PROMPT HUB</SectionLabel>
          <h2>Тебе не нужно<br />успевать <span>за всеми.</span><br />Нужна своя система.</h2>
        </div>
        <div className="audience-grid">
          <article className="reveal-on-scroll audience-card"><span>01</span><h3>ЕСЛИ ТЫ НАЧИНАЕШЬ С НУЛЯ</h3><p>Хочешь освоить ИИ без ощущения, что все уже знают больше. Внутри есть база, маршрут и поддержка.</p></article>
          <article className="reveal-on-scroll audience-card"><span>02</span><h3>ЕСЛИ ТЫ СПЕЦИАЛИСТ ИЛИ МАРКЕТОЛОГ</h3><p>Нужны готовые промпты и связки, которые ускоряют рабочие задачи и помогают усиливать результат.</p></article>
          <article className="reveal-on-scroll audience-card"><span>03</span><h3>ЕСЛИ ТЫ ПРЕДПРИНИМАТЕЛЬ</h3><p>Хочешь внедрять ИИ в процессы, освобождать время и находить новые точки роста для бизнеса.</p></article>
          <article className="reveal-on-scroll audience-card"><span>04</span><h3>ЕСЛИ ТЫ РАБОТАЕШЬ С КОМАНДОЙ</h3><p>Ищешь актуальные практики, кейсы и язык, на котором можно обсуждать внедрение ИИ с коллегами.</p></article>
        </div>
        <a className="button button-primary purchase-cta audience-cta" href={purchaseUrl} target="_blank" rel="noreferrer">Выбрать свой маршрут <ArrowUpRight size={18} /></a>
      </motion.section>

      <section className="living-section">
        <div className="living-header">
          <SectionLabel>ЖИВАЯ БАЗА</SectionLabel>
          <h2>Знания не лежат<br />на полке. <span>Они обновляются.</span></h2>
          <p>В PROMPT HUB важен не один идеальный урок, а постоянный доступ к тому, что можно развернуть в своей практике прямо сейчас.</p>
        </div>
        <div className="live-stack">
          {liveFormats.map((format, index) => (
            <article className={`live-card ${format.dark ? "live-card-dark" : ""} reveal-on-scroll live-card-reveal`} key={format.label}>
              <img src={format.image} alt="" loading="lazy" />
              <div className="live-overlay" />
              <div className="live-card-content">
                <div className="live-label"><span>{String(index + 1).padStart(2, "0")}</span>{format.label}</div>
                <h3>{format.title}</h3>
                <p>{format.text}</p>
                <a href="#navigator">Развернуть формат <ArrowRight size={17} /></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="maya-section reveal-on-scroll maya-reveal" id="maya">
        <div className="maya-visual">
          <span className="maya-visual-label">МАЙЯ / ГАЛИЦКАЯ</span>
          <img
            className="maya-full-photo maya-photo-reveal"
            src="/manus-storage/maya-galitskaya-full_8198fe53.png"
            alt="Майя Галицкая в ярком розово-лаймовом костюме"
            loading="lazy"
          />
          <div className="maya-b2b-note"><span>AI / B2B</span><b>5–100+</b><em>команд<br />в работе</em></div>
          <span className="maya-sticker">15 ЛЕТ<br />В МАРКЕТИНГЕ</span>
        </div>

        <div className="maya-content">
          <SectionLabel>АВТОР PROMPT HUB</SectionLabel>
          <p className="maya-name">МАЙЯ ГАЛИЦКАЯ</p>
          <h2>ИИ должен<br />работать <span>в процессе.</span></h2>
          <p className="maya-role">Эксперт по внедрению ИИ в B2B-команды, маркетолог-стратег и автор личных и корпоративных обучений по ИИ.</p>
          <p className="maya-intro">15 лет в маркетинге. Последние годы — системное внедрение ИИ в бизнес-процессы компаний: от корпоративных команд до государственных структур.</p>

          <div className="maya-facts" aria-label="Экспертиза Майи Галицкой">
            <div><strong>15</strong><span>лет<br />в маркетинге</span></div>
            <div><strong>3,5</strong><span>года специализации<br />на доходе с ИИ</span></div>
            <div><strong>5–100+</strong><span>человек<br />в командах</span></div>
          </div>

          <div className="maya-credentials">
            <span>ПРЕПОДАВАТЕЛЬ MBA И ГОСВУЗОВ</span>
            <span>СПИКЕР ФОРУМА МИНИСТЕРСТВА ЭКОНОМИКИ РО</span>
            <span>ТРЕНЕР КОРПОРАТИВНЫХ КОМАНД</span>
            <span>ПАРТНЁР БИЗНЕС-СООБЩЕСТВ ЮГА РОССИИ</span>
          </div>

          <blockquote>«Не “посмотрите, что умеет ChatGPT”, а “вот как это работает в вашем процессе прямо сейчас”.»</blockquote>
          <a className="button button-maya purchase-cta" href={purchaseUrl} target="_blank" rel="noreferrer">
            Войти в PROMPT HUB <small>и забрать связки</small> <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      <section className="membership-section reveal-on-scroll membership-reveal">
        <div className="membership-art">
          <div className="membership-signal">
            <img src="/manus-storage/maya-galitskaya-logo_61234b6a.svg" alt="" />
          </div>
          <span className="membership-caption top-caption">ВОВРЕМЯ</span>
          <span className="membership-caption bottom-caption">ПРИМЕНИТЬ</span>
          <div className="membership-orbit orbit-a" />
          <div className="membership-orbit orbit-b" />
          <div className="membership-index">
            <span>01 / НАЙТИ</span>
            <span>02 / РАЗОБРАТЬ</span>
            <span>03 / ПРИМЕНИТЬ</span>
          </div>
        </div>
        <div className="membership-copy">
          <SectionLabel>ТВОЁ МЕСТО В ПОТОКЕ</SectionLabel>
          <h2>Не сохраняй<br />на потом. <span>Собирай своё.</span></h2>
          <p>Когда ИИ меняется каждый день, важнее не собрать ещё больше ссылок. Важнее иметь среду, в которой можно быстро найти, проверить, обсудить и применить.</p>
          <ul className="membership-list">
            <li><Check size={17} /> База знаний и база промптов</li>
            <li><Check size={17} /> Связки нейросетей и автоматизации</li>
            <li><Check size={17} /> Эфиры, тренды, марафоны и разборы</li>
            <li><Check size={17} /> Комьюнити, кейсы, вакансии и заказы</li>
          </ul>
          <a className="button button-primary purchase-cta" href={purchaseUrl} target="_blank" rel="noreferrer">
            Получить доступ к связкам <ArrowUpRight size={19} />
          </a>
        </div>
      </section>

      <section className="reviews-section" id="reviews" aria-label="Реальные отзывы участников PROMPT HUB">
        <div className="reviews-signal-grid" aria-hidden="true" />
        <div className="reviews-heading">
          <div>
            <SectionLabel>КАК ЭТО ЗВУЧИТ ИЗНУТРИ</SectionLabel>
            <h2>Не обещания.<br /><span>Реальные сообщения.</span></h2>
          </div>
          <div className="reviews-proof">
            <strong>500+</strong>
            <span>участников в<br />закрытом сообществе</span>
          </div>
        </div>
        <p className="reviews-intro">Отзывы публикуем как есть: с живыми формулировками, эмоциями и прикладными результатами участников.</p>
        <div className="reviews-main-grid">
          {reviews.slice(0, 6).map((review, index) => (
            <figure className={`review-shot review-shot-${review.size} reveal-on-scroll review-shot-reveal`} key={review.image}>
              <figcaption><span>0{index + 1} / ОТЗЫВ</span><b>{review.label}</b></figcaption>
              <a href={review.image} target="_blank" rel="noreferrer" aria-label={`Открыть отзыв «${review.label}» в полном размере`}>
                <img src={review.image} alt={`Скриншот реального отзыва: ${review.label}`} />
              </a>
            </figure>
          ))}
        </div>
        <div className="reviews-more" aria-label="Ещё отзывы участников">
          {reviews.slice(6).map((review, index) => (
            <figure className="review-mini reveal-on-scroll review-shot-reveal" key={review.image}>
              <a href={review.image} target="_blank" rel="noreferrer" aria-label={`Открыть отзыв «${review.label}» в полном размере`}>
                <img src={review.image} alt={`Скриншот реального отзыва: ${review.label}`} />
              </a>
              <figcaption>0{index + 7} / {review.label}</figcaption>
            </figure>
          ))}
        </div>
        <div className="reviews-cta">
          <span>ПРИСОЕДИНИТЬСЯ К 500+ УЧАСТНИКАМ</span>
          <a className="button button-lime purchase-cta" href={purchaseUrl} target="_blank" rel="noreferrer">Войти в закрытое сообщество <ArrowUpRight size={18} /></a>
        </div>
      </section>

      <motion.section className="pricing-section" id="pricing" initial={reducedMotion ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.76, ease: [0.23, 1, 0.32, 1] }}>
        <div className="pricing-heading">
          <div>
            <SectionLabel>УЧАСТИЕ В PROMPT HUB</SectionLabel>
            <p className="pricing-brand">PROMPT HUB / ТАРИФЫ</p>
            <h2>Не «волшебная таблетка».<br /><span>Рабочая система надолго.</span></h2>
          </div>
          <div className="pricing-intro">
            <span className="pricing-intro-index">01</span>
            <div>
              <p>Внедрение ИИ — игра в долгую. Заходи, забирай связки и окупай участие с первого заказа.</p>
              <span className="pricing-community">500+ уже внутри закрытого сообщества</span>
              <a className="pricing-question-link" href="#question-form">Есть вопрос перед покупкой? Спроси Майю <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </div>
        <div className="pricing-grid">
          {pricingPlans.map((plan) => (
            <article className={`price-card ${plan.featured ? "price-card-featured" : ""} reveal-on-scroll price-card-reveal`} key={plan.period}>
              <div className="price-card-top">
                <span>{plan.tag}</span>
                {plan.discount && <b>{plan.discount}</b>}
              </div>
              <h3>{plan.period}</h3>
              <strong><PriceCounter value={plan.priceValue} /></strong>
              <p>{plan.note}</p>
              <a className="price-button purchase-cta" href={purchaseUrl} target="_blank" rel="noreferrer">
                {plan.featured ? "Забрать лучшее условие" : "Выбрать участие"} <ArrowUpRight size={17} />
              </a>
            </article>
          ))}
        </div>
        <p className="pricing-footnote">Все тарифы открывают доступ к актуальному пространству PROMPT HUB: знаниям, промптам, связкам, эфирам и комьюнити.</p>
      </motion.section>

      <section className="faq-section" id="faq">
        <div className="faq-heading">
          <SectionLabel>ВНУТРИ ВСЁ ПОНЯТНО</SectionLabel>
          <h2>Ответы, прежде<br />чем появится <span>вопрос.</span></h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => {
            const open = openFaq === index;
            return (
              <article className={`faq-item ${open ? "faq-item-open" : ""}`} key={faq.question}>
                <button type="button" onClick={() => setOpenFaq(open ? null : index)} aria-expanded={open}>
                  <span className="faq-index">0{index + 1}</span>
                  <span className="faq-question">{faq.question}</span>
                  <span className="faq-symbol">{open ? <Minus size={20} /> : <Plus size={20} />}</span>
                </button>
                <div className="faq-answer" aria-hidden={!open}>
                <p>{faq.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
        <form className="question-form reveal-on-scroll question-form-reveal" id="question-form" onSubmit={submitQuestion}>
          <div className="question-form-top">
            <span>01 / ВОПРОС ПЕРЕД ПОКУПКОЙ</span>
            <strong>Ответ придёт<br />Майе в Telegram</strong>
          </div>
          <h3>Спроси, если<br /><span>нужно уточнить.</span></h3>
          <p>Оставь контакт и вопрос — Майя увидит сообщение в личном Telegram.</p>
          <div className="question-fields">
            <label>
              <span>ТВОЁ ИМЯ</span>
              <input
                value={questionForm.name}
                onChange={(event) => setQuestionForm((current) => ({ ...current, name: event.target.value }))}
                placeholder="Например, Анна"
                autoComplete="name"
                required
              />
            </label>
            <label>
              <span>КАК С ТОБОЙ СВЯЗАТЬСЯ</span>
              <input
                value={questionForm.contact}
                onChange={(event) => {
                  setQuestionForm((current) => ({ ...current, contact: event.target.value }));
                  if (contactError) setContactError("");
                }}
                placeholder="@username, телефон или e-mail"
                autoComplete="email"
                aria-invalid={Boolean(contactError)}
                aria-describedby={contactError ? "contact-format-error" : undefined}
                required
              />
              {contactError && <small className="question-contact-error" id="contact-format-error">{contactError}</small>}
            </label>
            <label className="question-field-wide">
              <span>ТВОЙ ВОПРОС</span>
              <textarea
                value={questionForm.question}
                onChange={(event) => setQuestionForm((current) => ({ ...current, question: event.target.value }))}
                placeholder="Что хочется узнать перед вступлением?"
                rows={4}
                required
              />
            </label>
          </div>
          <div className="question-form-bottom">
            <p>Отправляя форму, ты соглашаешься с <a href={policyUrl} target="_blank" rel="noreferrer">политикой конфиденциальности</a>.</p>
            <button className="button button-primary purchase-cta" type="submit" disabled={questionMutation.isPending}>
              {questionMutation.isPending ? "ОТПРАВЛЯЕМ…" : "ОТПРАВИТЬ ВОПРОС МАЙЕ"} <ArrowUpRight size={18} />
            </button>
          </div>
          {questionSent && <p className="question-success" role="status">Готово. Вопрос уже отправлен Майе в Telegram.</p>}
          {questionMutation.isError && <p className="question-error" role="alert">{questionMutation.error.message}</p>}
        </form>
      </section>

      <section className="final-cta reveal-on-scroll final-reveal">
        <div className="final-grid"></div>
        <img className="final-logo" src="/manus-storage/maya-galitskaya-logo_61234b6a.svg" alt="" />
        <span className="final-index">PROMPT HUB / ИНДЕКС 10</span>
        <h2>Твой следующий<br /><span>рабочий ход</span> —<br />уже внутри.</h2>
        <p>Присоединяйся к актуальному клубу практического ИИ.</p>
        <a className="button button-light purchase-cta" href={purchaseUrl} target="_blank" rel="noreferrer">
          Забрать год со скидкой 40% <ArrowUpRight size={19} />
        </a>
        <div className="final-route"><span>БАЗА</span><i /> <span>ПРАКТИКА</span><i /> <span>КОМЬЮНИТИ</span></div>
      </section>

      <a className="telegram-float" href={telegramUrl} target="_blank" rel="noreferrer" aria-label="Открыть Telegram-канал Майи Галицкой">
        <Send size={22} strokeWidth={2.3} fill="currentColor" />
        <span>TELEGRAM<br />КАНАЛ</span>
      </a>

      <footer className="site-footer reveal-on-scroll footer-reveal">
        <div className="footer-top">
          <div className="footer-intro">
            <a className="brand-lockup footer-brand" href="#top" aria-label="PROMPT HUB — к началу страницы">
              <img src="/manus-storage/maya-galitskaya-logo_61234b6a.svg" alt="" className="brand-mark" />
              <span className="brand-wordmark">PROMPT<br />HUB</span>
            </a>
            <p>Актуальный клуб практического ИИ. База, связки, эфиры и комьюнити для тех, кто внедряет нейросети в работу.</p>
          </div>

          <div className="footer-telegram">
            <span>СВЯЗЬ С МАЙЕЙ / TELEGRAM</span>
            <a className="footer-telegram-button" href={telegramUrl} target="_blank" rel="noreferrer">
              Связаться со мной <ArrowUpRight size={18} />
            </a>
            <a className="footer-channel-link" href={telegramUrl} target="_blank" rel="noreferrer">
              Канал о нейросетях и внедрении ИИ <ArrowUpRight size={16} />
            </a>
          </div>

          <a className="footer-qr" href={telegramUrl} target="_blank" rel="noreferrer" aria-label="Открыть Telegram-канал Майи Галицкой">
            <span className="footer-qr-label">ЛИЧНАЯ СВЯЗЬ С МАЙЕЙ</span>
            <span className="footer-qr-media"><img src="/manus-storage/maya-telegram-qr_3223e8a4.jpg" alt="QR-код для личной связи с Майей Галицкой в Telegram" loading="lazy" /></span>
            <strong>СКАНИРУЙ QR-КОД</strong>
            <span className="footer-qr-copy">чтобы написать Майе лично<br />в Telegram</span>
          </a>
        </div>

        <div className="footer-legal">
          <div className="legal-heading">
            <span>ПРАВОВАЯ ИНФОРМАЦИЯ</span>
            <a href={policyUrl} target="_blank" rel="noreferrer">Политика конфиденциальности <ArrowUpRight size={15} /></a>
          </div>
          <div className="legal-details">
            <p><b>ИП ГАЛИЦКАЯ МАЙЯ ВЯЧЕСЛАВОВНА</b><br />ИНН: 615490332205<br />ОГРН: 320619600155953</p>
            <p>Р/С: 40802810300001648384<br />Банк: АО «ТИНЬКОФФ БАНК»<br />БИК: 044525974</p>
            <p>К/С: 30101810145250000974<br />© 2024. Все права защищены.</p>
          </div>
          <div className="footer-links">
            <a href="#navigator">Навигатор</a>
            <a href={purchaseUrl} target="_blank" rel="noreferrer">Войти от 2 000 ₽</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
