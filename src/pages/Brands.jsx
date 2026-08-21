import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { BsArrowRight } from "react-icons/bs";
import "../styles/brands.css";

// IMPORT BRAND IMAGES (FROM src/assets)
import yakshaImg from "../assets/YakshaWhiskey.png";
import saltyImg from "../assets/SaltyNerdVodka.png";
import cherrapunjiImg from "../assets/cherrapunji-gin_orig.png";
import macallanImg from "../assets/macallan.png";
import macallan1 from "../assets/macallan1.png";
import macallan2 from "../assets/macallan2.png";
import macallan3 from "../assets/macallan3.png";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const brands = [
  {
    key: "yaksha",
    name: "Yaksha",
    category: "Whiskey",
    image: yakshaImg,
    desc: "Yaksha is a bold Indian whiskey brand positioned for strong regional performance and scalable growth across Odisha, supported by structured sales execution and market penetration.",
    accent: "#8a5a2b",
  },
  {
    key: "salty",
    name: "Salty Nerd",
    category: "Vodka",
    image: saltyImg,
    desc: "Salty Nerd is a contemporary vodka brand targeted at urban and semi-urban consumers, designed for visibility-led growth and modern retail positioning.",
    accent: "#2c6e91",
  },
  {
    key: "cherrapunji",
    name: "Cherrapunji",
    category: "Eastern Craft Gin",
    image: cherrapunjiImg,
    desc: "Cherrapunji Eastern Craft Gin is inspired by the rainiest place on earth, blending regional storytelling with premium craft positioning for niche and premium liquor markets.",
    accent: "#1e6e5a",
  },
];

export default function Brands() {
  const macallanImages = [macallanImg, macallan1, macallan2, macallan3];
  const [currentMacallan, setCurrentMacallan] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMacallan((prev) => (prev + 1) % macallanImages.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* PAGE HEADER */}
      <section className="brands-hero">
        <div className="brands-hero-orb" />
        <Container>
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="text-center"
          >
            <motion.span className="section-eyebrow light" variants={fadeUp}>
              Our Portfolio
            </motion.span>
            <motion.h1 variants={fadeUp} className="brands-hero-title">
              Brands We Promote
            </motion.h1>
            <motion.p variants={fadeUp} className="brands-hero-subtitle">
              A curated portfolio spanning craft, contemporary, and
              ultra-premium spirits across Eastern India.
            </motion.p>
          </motion.div>
        </Container>
      </section>

      {/* BRAND SHOWCASES */}
      <section className="brands-section">
        <Container>
          {/* MACALLAN — featured showcase with gallery, now first */}
          <motion.div
            className="brand-row macallan-row"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="brand-row-glow macallan-glow" />

            <Row className="align-items-center g-5">
              <Col md={6} className="order-md-1">
                <motion.div
                  className="macallan-showcase"
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                >
                  <div className="macallan-frame-inner">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={currentMacallan}
                        src={macallanImages[currentMacallan]}
                        alt="The Macallan"
                        className="macallan-image"
                        loading="lazy"
                        initial={{ opacity: 0, scale: 1.06 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.7, ease: "easeInOut" }}
                      />
                    </AnimatePresence>
                    <span className="macallan-corner tl" />
                    <span className="macallan-corner tr" />
                    <span className="macallan-corner bl" />
                    <span className="macallan-corner br" />
                  </div>

                  <div className="macallan-thumbs">
                    {macallanImages.map((img, idx) => (
                      <button
                        key={idx}
                        className={`macallan-thumb ${
                          idx === currentMacallan ? "active" : ""
                        }`}
                        onClick={() => setCurrentMacallan(idx)}
                        aria-label={`Show Macallan image ${idx + 1}`}
                      >
                        <img src={img} alt="" loading="lazy" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              </Col>

              <Col md={6} className="order-md-2">
                <motion.div
                  className="brand-text-block"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
                >
                  <span className="brand-category featured">
                    Single Malt Scotch Whisky
                  </span>
                  <h3 className="brand-name">The Macallan</h3>
                  <p className="brand-description">
                    The Macallan is one of the world's most renowned premium
                    Scotch whisky brands, celebrated for exceptional
                    craftsmanship, rich character, and luxury positioning.
                    Our portfolio includes expressions such as Double Cask 12
                    Years, 15 Years, 18 Years, and Rare Cask, catering to
                    premium and ultra-premium whisky consumers.
                  </p>
                </motion.div>
              </Col>
            </Row>
          </motion.div>

          {/* REMAINING BRANDS — continue the alternating rhythm after Macallan (img-left) */}
          {brands.map((brand, i) => {
            const isReversed = i % 2 === 0; // Yaksha (i=0) → text-left, continuing the pattern
            return (
              <motion.div
                key={brand.key}
                className={`brand-row ${isReversed ? "reversed" : ""}`}
                style={{ "--brand-accent": brand.accent }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <div className="brand-row-glow" />

                <Row className="align-items-center g-5">
                  <Col md={6} className={isReversed ? "order-md-2" : "order-md-1"}>
                    <motion.div
                      className="brand-image-frame"
                      initial={{ opacity: 0, scale: 0.92 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                      whileHover={{ scale: 1.03 }}
                    >
                      <img
                        src={brand.image}
                        alt={brand.name}
                        className="brand-image"
                        loading="lazy"
                      />
                    </motion.div>
                  </Col>

                  <Col md={6} className={isReversed ? "order-md-1" : "order-md-2"}>
                    <motion.div
                      className={`brand-text-block ${isReversed ? "align-right" : ""}`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
                    >
                      <span className="brand-category">{brand.category}</span>
                      <h3 className="brand-name">{brand.name}</h3>
                      <p className="brand-description">{brand.desc}</p>
                    </motion.div>
                  </Col>
                </Row>
              </motion.div>
            );
          })}
        </Container>
      </section>

      {/* CTA */}
      <section className="brands-cta">
        <Container className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Want your brand featured here?</h3>
            <p>
              We partner with liquor brands ready to scale across Eastern
              India's markets.
            </p>
            <Button as={Link} to="/contact" className="cta-btn">
              Partner With Us <BsArrowRight className="ms-2" />
            </Button>
          </motion.div>
        </Container>
      </section>
    </>
  );
}