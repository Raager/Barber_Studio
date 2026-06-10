import { useInView } from "../hooks/useInView";
import dron from "../assets/dron.jpg";

const SKILLS = [
  "Класичні техніки",
  "Сучасний фейдинг",
  "Колористика",
  "Beard Grooming",
  "Весільний стайлінг",
  "Трихологія",
];
const STATS = [
  ["8+", "Років досвіду"],
  ["2K+", "Клієнтів у базі"],
  ["50+", "Навчено учнів"],
  ["3", "Авторські техніки"],
];

export default function About() {
  const [lRef, lVis] = useInView();
  const [rRef, rVis] = useInView();

  return (
    <section
      id="about"
      className="section-pad"
      style={{ background: "#080808", position: "relative" }}
    >
      <div
        style={{
          position: "absolute",
          right: 0,
          top: "8%",
          width: "40%",
          height: "65%",
          background:
            "radial-gradient(ellipse at right, rgba(201,168,76,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(36px,8vw,110px)",
            alignItems: "center",
          }}
          className="about-grid"
        >
          {/* Visual */}
          <div
            ref={lRef}
            style={{
              position: "relative",
              opacity: lVis ? 1 : 0,
              transform: lVis ? "none" : "translateX(-40px)",
              transition: "opacity 0.8s, transform 0.8s",
            }}
          >
            <div
              style={{
                position: "relative",
                aspectRatio: "3/4",
                background: "linear-gradient(135deg,#111,#1a1400,#0d0d0d)",
                border: "1px solid rgba(201,168,76,0.14)",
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

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to bottom, transparent 55%, rgba(8,8,8,0.65))",
                }}
              />
            </div>

            {/* Experience badge */}
            <div
              style={{
                position: "absolute",
                bottom: -18,
                right: -18,
                padding: "clamp(16px,3vw,24px)",
                background: "linear-gradient(135deg,#C9A84C,#8B6914)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: "clamp(32px,5vw,44px)",
                  fontWeight: 700,
                  color: "#080808",
                  lineHeight: 1,
                }}
              >
                8
              </div>
              <div
                style={{
                  fontFamily: "Manrope,sans-serif",
                  fontSize: 9,
                  letterSpacing: "0.14em",
                  color: "rgba(8,8,8,0.7)",
                  marginTop: 3,
                }}
              >
                РОКІВ ДОСВІДУ
              </div>
            </div>

            {/* Award badge — hidden on small mobile */}
            <div
              style={{
                position: "absolute",
                top: 26,
                left: -18,
                padding: "10px 14px",
                background: "rgba(8,8,8,0.92)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(201,168,76,0.18)",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
              className="award-badge"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M7 1l1.4 3.1 3.4.5-2.4 2.4.5 3.4L7 8.9 4.1 10.4l.5-3.4L2.2 4.6l3.4-.5L7 1z"
                  fill="#C9A84C"
                />
              </svg>
              <div>
                <div
                  style={{
                    fontFamily: "Manrope,sans-serif",
                    fontSize: 10,
                    color: "#F5F0E8",
                    fontWeight: 600,
                  }}
                >
                  Топ Майстер
                </div>
                <div
                  style={{
                    fontFamily: "Manrope,sans-serif",
                    fontSize: 9,
                    color: "rgba(154,149,137,0.55)",
                    letterSpacing: "0.1em",
                  }}
                >
                  UKRAINE 2024
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div
            ref={rRef}
            style={{
              opacity: rVis ? 1 : 0,
              transform: rVis ? "none" : "translateX(40px)",
              transition: "opacity 0.8s 0.1s, transform 0.8s 0.1s",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
              <div
                style={{
                  width: 28,
                  height: 1,
                  background: "linear-gradient(to right, transparent, #C9A84C)",
                }}
              />
              <span
                style={{
                  fontFamily: "Manrope,sans-serif",
                  fontSize: 10,
                  letterSpacing: "0.38em",
                  color: "#C9A84C",
                  fontWeight: 600,
                }}
              >
                ПРО МЕНЕ
              </span>
            </div>
            <h2
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: "clamp(28px,4vw,50px)",
                fontWeight: 700,
                color: "#F5F0E8",
                lineHeight: 1.15,
                marginBottom: 20,
              }}
            >
              Андрій Ковальчук —<br />
              <em style={{ fontStyle: "italic", fontWeight: 400 }}>Майстер Стилю</em>
            </h2>
            <div
              style={{
                width: 36,
                height: 2,
                background: "linear-gradient(90deg,#C9A84C,#E8C97A)",
                marginBottom: 22,
              }}
            />
            <p
              style={{
                fontFamily: "Manrope,sans-serif",
                fontSize: "clamp(13px,1.5vw,15px)",
                color: "rgba(154,149,137,0.85)",
                lineHeight: 1.85,
                fontWeight: 300,
                marginBottom: 16,
              }}
            >
              Понад 8 років я перетворюю зачіски на мистецтво. Навчався у кращих барберів Лондона та
              Мілана, здобував нагороди на міжнародних конкурсах.
            </p>
            <p
              style={{
                fontFamily: "Manrope,sans-serif",
                fontSize: "clamp(13px,1.5vw,15px)",
                color: "rgba(154,149,137,0.85)",
                lineHeight: 1.85,
                fontWeight: 300,
                marginBottom: 32,
              }}
            >
              Моя філософія: кожна людина унікальна, і я знаходжу той стиль, що розкриває її
              найкращу версію. Я не просто роблю стрижку — я створюю образ.
            </p>

            {/* Skills */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 32 }}>
              {SKILLS.map((s) => (
                <span
                  key={s}
                  style={{
                    padding: "5px 14px",
                    border: "1px solid rgba(201,168,76,0.18)",
                    fontFamily: "Manrope,sans-serif",
                    fontSize: 10,
                    letterSpacing: "0.1em",
                    color: "rgba(245,240,232,0.65)",
                    background: "rgba(201,168,76,0.04)",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>

            {/* Stats grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {STATS.map(([n, l]) => (
                <div
                  key={l}
                  style={{
                    padding: "clamp(12px,2vw,16px)",
                    border: "1px solid rgba(201,168,76,0.08)",
                    background: "rgba(255,255,255,0.018)",
                  }}
                >
                  <div
                    className="gold-text"
                    style={{
                      fontFamily: "'Playfair Display',serif",
                      fontSize: "clamp(22px,3vw,28px)",
                      fontWeight: 700,
                    }}
                  >
                    {n}
                  </div>
                  <div
                    style={{
                      fontFamily: "Manrope,sans-serif",
                      fontSize: 10,
                      color: "rgba(154,149,137,0.55)",
                      letterSpacing: "0.05em",
                      marginTop: 3,
                    }}
                  >
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media(max-width:768px){
          .about-grid{ grid-template-columns:1fr!important; }
          .award-badge{ display:none!important; }
        }
      `}</style>
    </section>
  );
}
