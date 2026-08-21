import { useEffect } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BsGraphUpArrow,
  BsPeople,
  BsShieldCheck,
  BsMap,
  BsArrowRight,
  BsArrowDown,
  BsClipboardCheck,
  BsTruck,
  BsAward,
} from "react-icons/bs";
import "../styles/home.css";
import liquorMarketing from "../assets/liquor-marketing.png";
import marketExecution from "../assets/market-execution.png";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const stats = [
  { value: "150+", label: "Brands Served" },
  { value: "4", label: "States Covered" },
  { value: "500+", label: "Retail Touchpoints" },
  { value: "12yrs", label: "Industry Experience" },
];

const bentoServices = [
  {
    title: "OSBCL Registration & Compliance",
    desc: "End-to-end regulatory handling so your brand enters the market cleanly.",
    icon: BsShieldCheck,
    size: "large",
  },
  {
    title: "Sales & Beat Planning",
    icon: BsGraphUpArrow,
    size: "small",
  },
  {
    title: "Depot-wise Stock Planning",
    icon: BsMap,
    size: "small",
  },
  {
    title: "Manpower Planning & Recruitment",
    desc: "On-ground teams built and managed for consistent market presence.",
    icon: BsPeople,
    size: "large",
  },
  {
    title: "Market Claims & Settlements",
    icon: BsClipboardCheck,
    size: "small",
  },
  {
    title: "Marketing Activity Execution",
    icon: BsTruck,
    size: "small",
  },
];

const process = [
  { step: "01", title: "Market Assessment", desc: "We study the regulatory and competitive landscape for your brand." },
  { step: "02", title: "Compliance Setup", desc: "OSBCL registration and licensing handled ground-up." },
  { step: "03", title: "Team Deployment", desc: "Sales manpower and beat plans go live across target depots." },
  { step: "04", title: "Growth Tracking", desc: "Ongoing data-driven optimization of sales and market claims." },
];

const marqueeItems = [
  "COMPLIANCE FIRST", "SALES DRIVEN", "EASTERN INDIA FOCUS", "STRONG MANPOWER",
  "COMPLIANCE FIRST", "SALES DRIVEN", "EASTERN INDIA FOCUS", "STRONG MANPOWER",
];

export default function Home() {
  useEffect(() => {
    document.body.style.overflowX = "hidden";
    return () => (document.body.style.overflowX = "auto");
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="home-hero">
        <div className="hero-orb orb-1" />
        <div className="hero-orb orb-2" />
        <Container>
          <Row className="align-items-center min-vh-hero">
            <Col lg={6}>
              <motion.div initial="hidden" animate="show" variants={stagger}>
                <motion.span className="hero-eyebrow" variants={fadeUp}>
                  Eastern India's Trusted Liquor Consultancy
                </motion.span>
                <motion.h1 variants={fadeUp} className="hero-title">
                  East India Spirits
                </motion.h1>
                <motion.p className="subtitle" variants={fadeUp}>
                  Sales & marketing consultancy built for liquor brands
                  navigating compliance, distribution, and growth across
                  Eastern India.
                </motion.p>
                <motion.div variants={fadeUp} className="hero-cta-row">
                  <Button as={Link} to="/contact" className="cta-btn">
                    Partner With Us <BsArrowRight className="ms-2" />
                  </Button>
                  <Link to="/services" className="hero-link">
                    Explore Services <BsArrowRight />
                  </Link>
                </motion.div>
              </motion.div>
            </Col>

            <Col lg={6} className="d-none d-lg-block">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="hero-visual"
              >
                <img
                  src={liquorMarketing}
                  alt="Liquor Marketing"
                  className="hero-visual-img"
                />

                <motion.div
                  className="floating-stat-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                >
                  <BsAward />
                  <div>
                    <strong>150+</strong>
                    <span>Brands Served</span>
                  </div>
                </motion.div>
              </motion.div>
            </Col>
          </Row>
        </Container>

        <motion.div
          className="scroll-indicator"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
        >
          <BsArrowDown />
        </motion.div>
      </section>

      {/* MARQUEE STRIP */}
      <div className="marquee-strip">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i}>
              {item} <span className="marquee-dot">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT — asymmetric with stats */}
      <section className="home-section light-bg">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={5}>
              <motion.div
                className="about-image-wrap"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7 }}
              >
                <img
                  src={marketExecution}
                  alt="Market Execution"
                  className="who-we-image"
                />
                <div className="about-badge">Est. Trusted Partner</div>
              </motion.div>
            </Col>

            <Col lg={7}>
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7 }}
              >
                <span className="section-eyebrow">Who We Are</span>
                <h2>
                  Specialists in liquor market entry
                  <br />
                  and sustained growth.
                </h2>
                <p>
                  East India Spirits is a specialized sales and marketing
                  consultancy dedicated to the alcoholic beverage industry.
                  We help liquor brands enter, grow, and sustain themselves
                  in highly regulated Eastern Indian markets.
                </p>
                <p>
                  Our strength lies in compliance-first execution, strong
                  on-ground networks, and data-driven sales planning.
                </p>

                <motion.div
                  className="stats-row"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.4 }}
                  variants={stagger}
                >
                  {stats.map((s, i) => (
                    <motion.div className="stat-item" key={i} variants={fadeUp}>
                      <strong>{s.value}</strong>
                      <span>{s.label}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* SERVICES — bento grid */}
      <section className="home-section">
        <Container>
          <motion.div
            className="section-heading-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-eyebrow">What We Do</span>
            <h2>Full-spectrum market support</h2>
          </motion.div>

          <motion.div
            className="bento-grid"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
          >
            {bentoServices.map(({ title, desc, icon: Icon, size }, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className={`bento-card ${size === "large" ? "bento-large" : ""}`}
              >
                <div className="service-icon">
                  <Icon />
                </div>
                <h5>{title}</h5>
                {desc && <p>{desc}</p>}
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-5">
            <Button as={Link} to="/services" className="cta-btn cta-btn-dark">
              View All Services <BsArrowRight className="ms-2" />
            </Button>
          </div>
        </Container>
      </section>

      {/* PROCESS — numbered horizontal steps */}
      <section className="home-section light-bg">
        <Container>
          <motion.div
            className="section-heading-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-eyebrow">How We Work</span>
            <h2>From entry to sustained growth</h2>
          </motion.div>

          <motion.div
            className="process-row"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            {process.map((p, i) => (
              <motion.div className="process-step" key={i} variants={fadeUp}>
                <span className="process-number">{p.step}</span>
                <h6>{p.title}</h6>
                <p>{p.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* CTA — split panel */}
      <section className="home-cta-split">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={7}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <h3>Looking to expand your brand?</h3>
                <p>
                  Let East India Spirits handle your sales, compliance, and
                  market execution across Eastern India.
                </p>
              </motion.div>
            </Col>
            <Col lg={5} className="text-lg-end">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15 }}
              >
                <Button as={Link} to="/contact" className="cta-btn cta-btn-light">
                  Get In Touch <BsArrowRight className="ms-2" />
                </Button>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}