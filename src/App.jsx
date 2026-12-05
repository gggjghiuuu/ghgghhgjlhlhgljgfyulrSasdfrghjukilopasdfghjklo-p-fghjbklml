import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Zap,
  Send,
  CheckCircle2,
  ArrowRight,
  Scale,
  Heart,
  Users,
} from "lucide-react";
import styles from "./App.module.css";

// ⚠️ ЗАМЕНИТЕ на ваш URL из Google Apps Script
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/ВАШ_ID/exec";
const values = [
  {
    icon: Scale,
    title: "Порядочность",
    desc: "Говорим честно, не навязываем лишнего. Работаем так, чтобы клиенты возвращались и рекомендовали нас.",
  },
  {
    icon: Heart,
    title: "Забота о клиенте",
    desc: "Подбираем оптимальное решение под задачи и бюджет. Думаем о вашем бизнесе как о своём.",
  },
  {
    icon: Users,
    title: "Командная работа",
    desc: "Вместе достигаем результата. Объединяем сильных специалистов для решения самых сложных задач.",
  },
];
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const services = [
  {
    title: "Поставка оборудования",
    desc: "Новое и б/у под задачи и бюджет кухни",
  },
  { title: "Диагностика и ремонт", desc: "Экстренный выезд инженера 24/7" },
  {
    title: "Монтаж и ТО оборудования",
    desc: "Пусконаладка и обслуживание по регламенту",
  },
  { title: "Вентиляция", desc: "Монтаж и ТО приточно-вытяжных систем" },
  { title: "Кондиционирование", desc: "Монтаж и ТО климатических систем" },
  {
    title: "Ремонт помещений",
    desc: "Отделка коммерческих помещений под ключ",
  },
  {
    title: "Мебель на заказ",
    desc: "Нестандартные решения для бизнеса и дома",
  },
];

const steps = [
  { num: "01", title: "Заявка", desc: "Номер №RRT, уточняем детали" },
  {
    num: "02",
    title: "Диагностика и смета",
    desc: "Фото и видео фиксация, цена по прайсу",
  },
  {
    num: "03",
    title: "Работы",
    desc: "Монтаж, ремонт или ТО с контролем качества",
  },
  {
    num: "04",
    title: "Акт и отчёт",
    desc: "Документы и материалы на Диске, доступ 24/7",
  },
];

// 📸 Положите фото в папку public/works с именами work-1.jpg ... work-6.jpg
const works = [
  { src: "./works/work-1.jpg" },
  { src: "./works/work-2.jpg" },
  { src: "./works/work-3.jpg" },
];

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus(null);
    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      setFormStatus("success");
      setFormData({ name: "", phone: "", message: "" });
    } catch {
      setFormStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="app-wrapper">
      {/* NAVBAR */}
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={styles.navbar}>
        <div>
          <div className={styles.navLogo}>Ресто Рем Торг</div>
          <div className={styles.navTagline}>Инженерно-торговая служба</div>
        </div>
        <a href="tel:+79933430353" className={styles.navPhone}>
          <Phone size={16} /> +7 (993) 343-03-53
        </a>
      </motion.nav>

      {/* HERO */}
      <header className={styles.hero}>
        <div className={styles.heroCircle} />
        <div className={styles.heroInner}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className={styles.heroBadge}>
            <Zap size={16} /> Работаем 24/7
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className={styles.heroTitle}>
            Ресто
            <br />
            Рем
            <br />
            Торг
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className={styles.heroTagline}>
            Инженерно-торговая служба для предприятий общественного питания
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className={styles.heroButtons}>
            <a href="#contacts" className={styles.btnDark}>
              Оставить заявку <ArrowRight size={18} />
            </a>
            <a href="#services" className={styles.btnGhost}>
              Наши услуги
            </a>
          </motion.div>
        </div>
      </header>

      {/* MARQUEE */}
      <div className={styles.marqueeStrip}>
        <div className={`${styles.marqueeContent} animate-marquee`}>
          <span>Поставка оборудования +</span>
          <span>Диагностика и ремонт +</span>
          <span>Монтаж и ТО +</span>
          <span>Вентиляция +</span>
          <span>Кондиционирование +</span>
          <span>Ремонт помещений +</span>
          <span>Мебель на заказ +</span>
          <span>Поставка оборудования +</span>
          <span>Диагностика и ремонт +</span>
          <span>Монтаж и ТО +</span>
          <span>Вентиляция +</span>
          <span>Кондиционирование +</span>
          <span>Ремонт помещений +</span>
          <span>Мебель на заказ +</span>
        </div>
      </div>

      {/* SERVICES */}
      <section id="services" className={styles.section}>
        <div className={styles.sectionInner}>
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className={styles.sectionTitle}>
            Услуги <span>— 7 направлений</span>
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className={styles.servicesGrid}>
            {services.map((s, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className={styles.serviceCard}>
                <div className={styles.serviceNum}>0{i + 1}</div>
                <h3 className={styles.serviceTitle}>{s.title}</h3>
                <p className={styles.serviceDesc}>{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      {/* MISSION & VALUES */}
      <section className={`${styles.section} ${styles.missionSection}`}>
        <div className={styles.missionInner}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}>
            <motion.span variants={fadeUp} className={styles.missionLabel}>
              Наша миссия
            </motion.span>

            <motion.h2 variants={fadeUp} className={styles.missionTitle}>
              Мы помогаем клиентам стабильно работать и развиваться
            </motion.h2>

            <motion.p variants={fadeUp} className={styles.missionDesc}>
              Для этого объединяем сильных специалистов, создаём полезные
              проекты и строим отношения на доверии и взаимном уважении.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className={styles.valuesGrid}>
            {values.map((value, i) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className={styles.valueCard}>
                  <div className={styles.valueIcon}>
                    <Icon size={28} strokeWidth={2} />
                  </div>
                  <h3 className={styles.valueTitle}>{value.title}</h3>
                  <p className={styles.valueDesc}>{value.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
      {/* PROCESS */}
      <section className={`${styles.section} ${styles.processSection}`}>
        <div className={styles.sectionInner}>
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className={styles.sectionTitle}>
            Как мы <span>работаем</span>
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className={styles.processGrid}>
            {steps.map((step, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className={styles.processStep}>
                <div className={styles.processNum}>{step.num}</div>
                <h3 className={styles.processTitle}>{step.title}</h3>
                <p className={styles.processDesc}>{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WORKS */}
      <section className={styles.section}>
        <div className={styles.sectionInner}>
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className={styles.sectionTitle}>
            Наши <span>работы</span>
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className={styles.worksGrid}>
            {works.map((w, i) => (
              <motion.div key={i} variants={fadeUp} className={styles.workCard}>
                <img
                  src={w.src}
                  loading="lazy"
                  className={styles.workImg}
                  onError={(e) => (e.currentTarget.dataset.failed = "true")}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section
        id="contacts"
        className={`${styles.section} ${styles.ctaSection}`}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>Оставьте заявку</h2>
          <p className={styles.ctaSub}>
            Приедем в течение 2 часов. Работаем 24/7
          </p>

          {formStatus === "success" ? (
            <div className={styles.formSuccess}>
              <CheckCircle2 size={56} color="var(--green)" />
              <div className={styles.formSuccessTitle}>Заявка отправлена!</div>
              <div>Свяжемся с вами в течение 30 минут</div>
            </div>
          ) : (
            <form className={styles.ctaForm} onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Ваше имя"
                className={styles.ctaInput}
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
              <input
                type="tel"
                placeholder="Телефон"
                className={styles.ctaInput}
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                required
              />
              <button
                type="submit"
                className={styles.ctaSubmit}
                disabled={isSubmitting}>
                {isSubmitting ? "Отправка..." : "Отправить"}
              </button>
              {formStatus === "error" && (
                <p className={styles.formError}>
                  Ошибка. Позвоните нам: +7 (993) 343-03-53
                </p>
              )}
            </form>
          )}
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>
            <div className={styles.footerLogo}>Ресто Рем Торг</div>
            <div className={styles.footerContacts}>
              <a href="tel:+79933430353" className={styles.footerContact}>
                +7 (993) 343-03-53
              </a>
              <a
                href="mailto:restoremtorg@mail.ru"
                className={styles.footerContact}>
                restoremtorg@mail.ru
              </a>
            </div>
          </div>
          <div className={styles.footerSocials}>
            <a
              href="https://t.me/restoremtorg"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="Telegram">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round">
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
            </a>
            <a
              href="https://instagram.com/restoremtorg"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="Instagram">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
