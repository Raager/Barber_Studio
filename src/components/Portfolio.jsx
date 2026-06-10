import { useState } from "react";
import { useInView } from "../hooks/useInView";
import classicPomp from "../assets/classic-pomp.jpg";
import waveTexture from "../assets/wave-texture.webp";
import beardMaster from "../assets/beard-master.jpg";
import skinFade from "../assets/skin-fade.webp";
import frenchBob from "../assets/french-bob.webp";
import contur from "../assets/contur.jpg";

const ITEMS = [
  {
    id: 1,
    title: "Класичний помп",
    cat: "СТРИЖКА",
    wide: true,
    grad: "linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)",
    accent: "#C9A84C",
    img: classicPomp,
  },
  {
    id: 2,
    title: "Текстурна хвиля",
    cat: "УКЛАДКА",
    grad: "linear-gradient(135deg,#2d1b00,#4a2e00,#1a0f00)",
    accent: "#E8C97A",
    img: waveTexture,
  },
  {
    id: 3,
    title: "Борода майстра",
    cat: "БОРОДА",
    grad: "linear-gradient(135deg,#0d0d0d,#1a1a1a,#111)",
    accent: "#C9A84C",
    img: beardMaster,
  },
  {
    id: 4,
    title: "Скін-фейд",
    cat: "ФЕЙД",
    grad: "linear-gradient(135deg,#1a0a00,#2d1500,#0d0700)",
    accent: "#E8C97A",
    img: skinFade,
  },
  {
    id: 5,
    title: "Балаяж",
    cat: "ФАРБУВАННЯ",
    wide: true,
    grad: "linear-gradient(135deg,#0a0a1a,#1a1a3e,#0d0d2d)",
    accent: "#C9A84C",
    img: frenchBob,
  },
  {
    id: 6,
    title: "Контур",
    cat: "ОФОРМЛЕННЯ",
    grad: "linear-gradient(135deg,#1a0d00,#331a00,#1a0d00)",
    accent: "#E8C97A",
    img: contur,
  },
];

function Card({ item, index }) {
  const [hov, setHov] = useState(false);
  const [ref, vis] = useInView();

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        gridColumn: item.wide ? "span 2" : "span 1",
        position: "relative",
        overflow: "hidden",
        cursor: "none",
        aspectRatio: item.wide ? "16/7" : "3/4",
        border: `1px solid ${hov ? "rgba(201,168,76,0.35)" : "rgba(201,168,76,0.08)"}`,
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.65s ${index * 0.08}s, transform 0.65s ${index * 0.08}s, border-color 0.35s`,
      }}
    >
      {/* Art bg */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: item.grad,
          transform: `scale(${hov ? 1.05 : 1})`,
          transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        <img
          src={item.img}
          alt={item.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.7s cubic-bezier(0.4,0,0.2,1)",
            transform: hov ? "scale(1.06)" : "scale(1)",
            filter: hov ? "brightness(0.7)" : "brightness(0.55)",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse at center, ${item.accent}18 0%, transparent 72%)`,
            opacity: hov ? 1 : 0,
            transition: "opacity 0.4s",
          }}
        />
      </div>

      {/* Badge */}
      <div
        style={{
          position: "absolute",
          top: 14,
          left: 14,
          padding: "3px 10px",
          background: "rgba(8,8,8,0.72)",
          backdropFilter: "blur(10px)",
          border: `1px solid ${item.accent}28`,
          fontFamily: "Manrope,sans-serif",
          fontSize: 8,
          letterSpacing: "0.25em",
          color: item.accent,
          fontWeight: 600,
        }}
      >
        {item.cat}
      </div>

      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(8,8,8,0.95) 0%, rgba(8,8,8,0.3) 55%, transparent 100%)",
          opacity: hov ? 1 : 0.4,
          transition: "opacity 0.35s",
        }}
      />

      {/* Title */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "clamp(16px,3vw,24px)",
          transform: `translateY(${hov ? 0 : 8}px)`,
          opacity: hov ? 1 : 0.55,
          transition: "all 0.35s",
        }}
      >
        <h3
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: "clamp(16px,2.5vw,22px)",
            color: "#F5F0E8",
            fontWeight: 600,
            marginBottom: 6,
          }}
        >
          {item.title}
        </h3>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            opacity: hov ? 1 : 0,
            transition: "opacity 0.25s 0.05s",
          }}
        >
          <div style={{ width: 20, height: 1, background: item.accent }} />
          <span
            style={{
              fontFamily: "Manrope,sans-serif",
              fontSize: 10,
              color: item.accent,
              letterSpacing: "0.15em",
            }}
          >
            ПЕРЕГЛЯНУТИ
          </span>
        </div>
      </div>

      {/* Corner accent */}
      {hov && (
        <>
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: 32,
              height: 1,
              background: item.accent,
              opacity: 0.45,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: 1,
              height: 32,
              background: item.accent,
              opacity: 0.45,
            }}
          />
        </>
      )}
    </div>
  );
}

export default function Portfolio() {
  const [ref, vis] = useInView();
  return (
    <section id="portfolio" className="section-pad" style={{ background: "#080808" }}>
      <div className="container">
        {/* Header */}
        <div
          ref={ref}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "clamp(36px,5vw,56px)",
            flexWrap: "wrap",
            gap: 16,
            opacity: vis ? 1 : 0,
            transform: vis ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.7s, transform 0.7s",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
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
                ПОРТФОЛІО
              </span>
            </div>
            <h2
              style={{
                fontFamily: "'Playfair Display',serif",
                fontSize: "clamp(32px,5vw,60px)",
                fontWeight: 700,
                color: "#F5F0E8",
                lineHeight: 1.1,
              }}
            >
              Мої <em style={{ fontStyle: "italic", fontWeight: 400 }}>Роботи</em>
            </h2>
          </div>
          <p
            style={{
              fontFamily: "Manrope,sans-serif",
              fontSize: 13,
              color: "rgba(154,149,137,0.75)",
              maxWidth: 300,
              lineHeight: 1.7,
              fontWeight: 300,
            }}
          >
            Кожна робота — індивідуальний підхід та прагнення до досконалості
          </p>
        </div>

        {/* Grid — responsive: 3col desktop, 2col tablet, 1col mobile */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: "clamp(10px,1.5vw,16px)",
          }}
          className="portfolio-grid"
        >
          {ITEMS.map((item, i) => (
            <Card key={item.id} item={item} index={i} />
          ))}
        </div>

        {/* View all */}
        <div style={{ textAlign: "center", marginTop: "clamp(32px,5vw,52px)" }}>
          <button
            style={{
              background: "transparent",
              border: "1px solid rgba(201,168,76,0.28)",
              padding: "13px clamp(28px,5vw,48px)",
              fontFamily: "Manrope,sans-serif",
              fontSize: 10,
              letterSpacing: "0.22em",
              fontWeight: 600,
              color: "#C9A84C",
              cursor: "pointer",
              transition: "all 0.25s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(201,168,76,0.07)";
              e.currentTarget.style.borderColor = "rgba(201,168,76,0.55)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = "rgba(201,168,76,0.28)";
            }}
          >
            ПЕРЕГЛЯНУТИ ВСІ РОБОТИ
          </button>
        </div>
      </div>
      <style>{`
        @media(max-width:1024px){ .portfolio-grid{ grid-template-columns:repeat(2,1fr)!important } .portfolio-grid>div[style*="span 2"]{ grid-column:span 2!important } }
        @media(max-width:600px){  .portfolio-grid{ grid-template-columns:1fr!important } .portfolio-grid>div[style*="span 2"]{ grid-column:span 1!important; aspect-ratio:4/3!important } }
      `}</style>
    </section>
  );
}
