import { motion } from "framer-motion";
import dron from "../assets/dron.jpg";

const skills = [
  "Класичні техніки",
  "Сучасний фейдинг",
  "Колористика",
  "Beard Grooming",
  "Весільний стайлінг",
  "Трихологія",
];

export default function About() {
  return (
    <section
      id="about"
      style={{ padding: "clamp(80px, 10vw, 140px) 0", background: "#080808", position: "relative" }}
    >
      {/* Background element */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: "10%",
          width: "40%",
          height: "60%",
          background:
            "radial-gradient(ellipse at right, rgba(201,168,76,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 clamp(24px, 5vw, 60px)" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(40px, 8vw, 120px)",
            alignItems: "center",
          }}
        >
          {/* Left — visual */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
            style={{ position: "relative" }}
          >
            {/* Main photo */}
            <div
              style={{
                position: "relative",
                aspectRatio: "3/4",
                border: "1px solid rgba(201,168,76,0.15)",
                overflow: "hidden",
              }}
            >
              <img
                src={dron}
                alt="Barber portrait"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: "brightness(0.9) contrast(1.05)",
                  transform: "scale(1)",
                  transition: "transform 0.6s ease, filter 0.6s ease",
                }}
              />

              {/* dark overlay for premium look */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to bottom, transparent 50%, rgba(8,8,8,0.85))",
                }}
              />

              {/* subtle gold frame */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  boxShadow: "inset 0 0 0 1px rgba(201,168,76,0.15)",
                }}
              />
            </div>
            {/* Experience badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              style={{
                position: "absolute",
                bottom: "-20px",
                right: "-20px",
                padding: "24px",
                background: "linear-gradient(135deg, #C9A84C 0%, #8B6914 100%)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "Playfair Display, serif",
                  fontSize: "42px",
                  fontWeight: 700,
                  color: "#080808",
                  lineHeight: 1,
                }}
              >
                8
              </div>
              <div
                style={{
                  fontFamily: "Manrope",
                  fontSize: "10px",
                  letterSpacing: "0.15em",
                  color: "#080808",
                  opacity: 0.7,
                  marginTop: "4px",
                }}
              >
                РОКІВ ДОСВІДУ
              </div>
            </motion.div>

            {/* Floating award tag */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.6 }}
              style={{
                position: "absolute",
                top: "30px",
                left: "-20px",
                padding: "12px 16px",
                background: "rgba(8,8,8,0.9)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(201,168,76,0.2)",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 1l1.8 3.7 4.1.6-3 2.9.7 4L8 10.3 4.4 12.2l.7-4-3-2.9 4.1-.6L8 1z"
                  fill="#C9A84C"
                />
              </svg>
              <div>
                <div
                  style={{
                    fontFamily: "Manrope",
                    fontSize: "11px",
                    color: "#F5F0E8",
                    fontWeight: 600,
                  }}
                >
                  Топ Майстер
                </div>
                <div
                  style={{
                    fontFamily: "Manrope",
                    fontSize: "10px",
                    color: "rgba(154,149,137,0.6)",
                    letterSpacing: "0.1em",
                  }}
                >
                  UKRAINE 2024
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — text */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          >
            <div
              style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}
            >
              <div
                style={{
                  width: "30px",
                  height: "1px",
                  background: "linear-gradient(to right, transparent, #C9A84C)",
                }}
              />
              <span
                style={{
                  fontFamily: "Manrope",
                  fontSize: "10px",
                  letterSpacing: "0.4em",
                  color: "#C9A84C",
                  fontWeight: 600,
                }}
              >
                ПРО МЕНЕ
              </span>
            </div>

            <h2
              style={{
                fontFamily: "Playfair Display, serif",
                fontSize: "clamp(32px, 4vw, 52px)",
                fontWeight: 700,
                color: "#F5F0E8",
                lineHeight: 1.15,
                marginBottom: "24px",
              }}
            >
              Андрій Ковальчук —<br />
              <em style={{ fontStyle: "italic", fontWeight: 400 }}>Майстер Стилю</em>
            </h2>

            <div
              style={{
                width: "40px",
                height: "2px",
                background: "linear-gradient(90deg, #C9A84C, #E8C97A)",
                marginBottom: "28px",
              }}
            />

            <p
              style={{
                fontFamily: "Manrope",
                fontSize: "15px",
                color: "rgba(154,149,137,0.85)",
                lineHeight: 1.85,
                fontWeight: 300,
                marginBottom: "20px",
              }}
            >
              Понад 8 років я перетворюю зачіски на мистецтво. Навчався у кращих барберах Лондона та
              Мілана, здобував нагороди на міжнародних конкурсах і працював на знімальних
              майданчиках для глянцевих журналів.
            </p>
            <p
              style={{
                fontFamily: "Manrope",
                fontSize: "15px",
                color: "rgba(154,149,137,0.85)",
                lineHeight: 1.85,
                fontWeight: 300,
                marginBottom: "40px",
              }}
            >
              Моя філософія проста: кожна людина унікальна, і я знаходжу той стиль, що розкриває її
              найкращу версію. Я не просто роблю стрижку — я створюю образ, що говорить без слів.
            </p>

            {/* Skills */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "40px" }}>
              {skills.map((skill, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 + 0.3 }}
                  style={{
                    padding: "6px 16px",
                    border: "1px solid rgba(201,168,76,0.2)",
                    fontFamily: "Manrope",
                    fontSize: "11px",
                    letterSpacing: "0.1em",
                    color: "rgba(245,240,232,0.7)",
                    fontWeight: 500,
                    background: "rgba(201,168,76,0.04)",
                  }}
                >
                  {skill}
                </motion.div>
              ))}
            </div>

            {/* Certifications */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {[
                { num: "15+", label: "Міжнародних нагород" },
                { num: "2K+", label: "Клієнтів у базі" },
                { num: "50+", label: "Навчено учнів" },
                { num: "3", label: "Авторських техніки" },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    padding: "16px",
                    border: "1px solid rgba(201,168,76,0.08)",
                    background: "rgba(255,255,255,0.02)",
                  }}
                >
                  <div
                    className="gold-text"
                    style={{
                      fontFamily: "Playfair Display, serif",
                      fontSize: "28px",
                      fontWeight: 700,
                    }}
                  >
                    {item.num}
                  </div>
                  <div
                    style={{
                      fontFamily: "Manrope",
                      fontSize: "11px",
                      color: "rgba(154,149,137,0.6)",
                      letterSpacing: "0.05em",
                      marginTop: "4px",
                    }}
                  >
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
