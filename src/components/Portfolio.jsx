import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import classicPomp from "../assets/classic-pomp.jpg";
import waveTexture from "../assets/wave-texture.webp";
import beardMaster from "../assets/beard-master.jpg";
import skinFade from "../assets/skin-fade.webp";
import frenchBob from "../assets/french-bob.webp";
import contur from "../assets/contur.jpg";
import { s } from "framer-motion/client";

// Abstract art placeholders representing barbershop work with gradient-based visuals
const portfolioItems = [
  {
    id: 1,
    title: "Класичний помп",
    cat: "СТРИЖКА",
    featured: true,
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)",
    accent: "#C9A84C",
    img: classicPomp,
  },
  {
    id: 2,
    title: "Текстурна хвиля",
    cat: "УКЛАДКА",
    gradient: "linear-gradient(135deg, #2d1b00 0%, #4a2e00 50%, #1a0f00 100%)",
    accent: "#E8C97A",
    img: waveTexture,
  },
  {
    id: 3,
    title: "Борода майстра",
    cat: "БОРОДА",
    gradient: "linear-gradient(135deg, #0d0d0d 0%, #1a1a1a 50%, #111 100%)",
    accent: "#C9A84C",
    img: beardMaster,
  },
  {
    id: 4,
    title: "Скін-фейд",
    cat: "ФЕЙД",
    gradient: "linear-gradient(135deg, #1a0a00 0%, #2d1500 60%, #0d0700 100%)",
    accent: "#E8C97A",
    img: skinFade,
  },
  {
    id: 5,
    title: "Французький боб",
    cat: "ФАРБУВАННЯ",
    featured: true,
    gradient: "linear-gradient(135deg, #0a0a1a 0%, #1a1a3e 50%, #0d0d2d 100%)",
    accent: "#C9A84C",
    img: frenchBob,
  },
  {
    id: 6,
    title: "Підкреслений контур",
    cat: "ОФОРМЛЕННЯ",
    gradient: "linear-gradient(135deg, #1a0d00 0%, #331a00 50%, #1a0d00 100%)",
    accent: "#E8C97A",
    img: contur,
  },
];

const GalleryCard = ({ item, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      className={item.featured ? "col-span-2 row-span-1" : ""}
      style={{ gridColumn: item.featured && window.innerWidth > 768 ? "span 2" : undefined }}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: "relative",
          overflow: "hidden",
          aspectRatio: item.featured ? "2/1" : "3/4",
          cursor: "none",
          border: "1px solid rgba(201,168,76,0.08)",
          transition: "border-color 0.4s",
          borderColor: hovered ? "rgba(201,168,76,0.35)" : "rgba(201,168,76,0.08)",
        }}
      >
        {/* Background image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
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
              transform: hovered ? "scale(1.06)" : "scale(1)",
              filter: hovered ? "brightness(0.7)" : "brightness(0.55)",
            }}
          />

          {/* Dark overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(8,8,8,0.95) 0%, rgba(8,8,8,0.3) 50%, rgba(0,0,0,0.2) 100%)",
            }}
          />

          {/* Gold glow */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `radial-gradient(circle at center, ${item.accent}20 0%, transparent 70%)`,
              opacity: hovered ? 1 : 0,
              transition: "opacity 0.5s",
            }}
          />
        </div>
        {/* Category badge */}
        <div
          style={{
            position: "absolute",
            top: "16px",
            left: "16px",
            padding: "4px 12px",
            background: "rgba(8,8,8,0.7)",
            backdropFilter: "blur(10px)",
            border: `1px solid ${item.accent}30`,
            fontFamily: "Manrope",
            fontSize: "9px",
            letterSpacing: "0.25em",
            color: item.accent,
            fontWeight: 600,
          }}
        >
          {item.cat}
        </div>

        {/* Hover overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(8,8,8,0.95) 0%, rgba(8,8,8,0.3) 50%, transparent 100%)",
            opacity: hovered ? 1 : 0.4,
            transition: "opacity 0.4s",
          }}
        />

        {/* Title */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "24px",
            transform: hovered ? "translateY(0)" : "translateY(10px)",
            opacity: hovered ? 1 : 0.6,
            transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
          }}
        >
          <h3
            style={{
              fontFamily: "Playfair Display, serif",
              fontSize: "22px",
              color: "#F5F0E8",
              fontWeight: 600,
              marginBottom: "8px",
            }}
          >
            {item.title}
          </h3>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              opacity: hovered ? 1 : 0,
              transition: "opacity 0.3s 0.1s",
            }}
          >
            <div style={{ width: "24px", height: "1px", background: item.accent }} />
            <span
              style={{
                fontFamily: "Manrope",
                fontSize: "11px",
                color: item.accent,
                letterSpacing: "0.15em",
              }}
            >
              ПЕРЕГЛЯНУТИ
            </span>
          </div>
        </div>

        {/* Corner accent */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "40px",
            height: "40px",
            overflow: "hidden",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: "1px",
              height: "40px",
              background: item.accent,
              opacity: 0.5,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: "40px",
              height: "1px",
              background: item.accent,
              opacity: 0.5,
            }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      style={{ padding: "clamp(80px, 10vw, 140px) 0", background: "#080808" }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 clamp(24px, 5vw, 60px)" }}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "60px",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          <div>
            <div
              style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}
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
                ПОРТФОЛІО
              </span>
            </div>
            <h2
              style={{
                fontFamily: "Playfair Display, serif",
                fontSize: "clamp(36px, 5vw, 64px)",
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
              fontFamily: "Manrope",
              fontSize: "14px",
              color: "rgba(154,149,137,0.8)",
              maxWidth: "320px",
              lineHeight: 1.7,
              fontWeight: 300,
            }}
          >
            Кожна робота відображає індивідуальний підхід та прагнення до досконалості
          </p>
        </motion.div>

        {/* Gallery grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
          {portfolioItems.map((item, i) => (
            <GalleryCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {/* View all */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          style={{ textAlign: "center", marginTop: "60px" }}
        >
          <button
            style={{
              background: "transparent",
              border: "1px solid rgba(201,168,76,0.3)",
              padding: "14px 48px",
              fontFamily: "Manrope",
              fontSize: "11px",
              letterSpacing: "0.25em",
              fontWeight: 600,
              color: "#C9A84C",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(201,168,76,0.08)";
              e.currentTarget.style.borderColor = "rgba(201,168,76,0.6)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)";
            }}
          >
            ПЕРЕГЛЯНУТИ ВСІ РОБОТИ
          </button>
        </motion.div>
      </div>
    </section>
  );
}
