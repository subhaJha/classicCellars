import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Button } from "react-bootstrap";
import { motion } from "framer-motion";
import {
  BsShieldCheck,
  BsGraphUpArrow,
  BsPeople,
  BsMap,
  BsArrowRight,
  BsBullseye,
  BsEye,
} from "react-icons/bs";
import "../styles/about.css";

import marketExecution from "../assets/market-execution.png";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const values = [
  {
    icon: BsShieldCheck,
    title: "Compliance First",
    desc: "Every engagement starts with regulatory clarity — licensing, excise rules, and depot compliance handled correctly from day one.",
  },
  {
    icon: BsGraphUpArrow,
    title: "Data-Driven Sales",
    desc: "Beat plans, stock allocation, and market claims are built on real depot-level data, not guesswork.",
  },
  {
    icon: BsPeople,
    title: "Strong Manpower Networks",
    desc: "A vetted, trained on-ground team across every region we operate in, ready to represent your brand.",
  },
  {
    icon: BsMap,
    title: "Regional Depth",
    desc: "Years of hands-on presence across Odisha, West Bengal, Assam, and Jharkhand — not a generic pan-India approach.",
  },
];

const timeline = [
  { year: "Foundation", title: "Built for a Regulated Industry", desc: "Classic Cellars was formed to solve a specific problem: liquor brands entering Eastern India needed a partner who understood both compliance and sales execution." },
  { year: "Expansion", title: "Multi-State Presence", desc: "Grew operations across Odisha, West Bengal, Assam, and Jharkhand, building depot-level networks in each region." },
  { year: "Today", title: "End-to-End Growth Partner", desc: "From OSBCL registration to manpower deployment and market claims, we now act as a full extended growth arm for partner brands." },
];

export default function About() {
  return (
    <>
      {/* PAGE HEADER */}
      <section className="about-hero">
        <div className="about-hero-orb" />
        <Container>
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="text-center"
          >
            <motion.span className="section-eyebrow light" variants={fadeUp}>
              Who We Are
            </motion.span>
            <motion.h1 variants={fadeUp} className="about-hero-title">
              About Classic Cellars
            </motion.h1>
            <motion.p variants={fadeUp} className="about-hero-subtitle">
              A specialized sales and marketing consultancy built exclusively
              for the alcoholic beverage industry across Eastern India.
            </motion.p>
          </motion.div>
        </Container>
      </section>

      {/* INTRO SPLIT */}
      <section className="about-section">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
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
                  className="about-image"
                />
                <div className="about-badge">Eastern India Focused</div>
              </motion.div>
            </Col>

            <Col lg={6}>
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7 }}
              >
                <span className="section-eyebrow">Our Story</span>
                <h2>Structured, compliance-first growth</h2>
                <p>
                  Classic Cellars is a specialized sales and marketing
                  consultancy focused exclusively on the alcoholic beverage
                  industry. We work closely with liquor brands to help them
                  navigate complex excise regulations and build sustainable
                  market presence.
                </p>
                <p>
                  Our operations are deeply rooted in Eastern India, with
                  active execution across Odisha, West Bengal, Assam, and
                  Jharkhand. From registrations and compliance to on-ground
                  sales execution, we act as an extended growth arm for our
                  partner brands.
                </p>
                <p>
                  With a strong understanding of depot systems, beat
                  planning, manpower deployment, and market intelligence,
                  Classic Cellars delivers structured, scalable, and
                  compliance-first growth strategies.
                </p>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* MISSION / VISION */}
      <section className="about-section light-bg">
        <Container>
          <Row className="g-4">
            <Col md={6}>
              <motion.div
                className="mv-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
              >
                <BsBullseye className="mv-icon" />
                <h5>Our Mission</h5>
                <p>
                  To give liquor brands a compliant, structured, and
                  data-backed path into Eastern Indian markets — removing the
                  regulatory and operational barriers that typically slow
                  market entry.
                </p>
              </motion.div>
            </Col>
            <Col md={6}>
              <motion.div
                className="mv-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.15 }}
              >
                <BsEye className="mv-icon" />
                <h5>Our Vision</h5>
                <p>
                  To be the most trusted sales and compliance partner for
                  alcoholic beverage brands operating anywhere across Eastern
                  India.
                </p>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* VALUES GRID */}
      <section className="about-section">
        <Container>
          <motion.div
            className="section-heading-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-eyebrow">What Sets Us Apart</span>
            <h2>Built on four core strengths</h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={stagger}
          >
            <Row className="g-4">
              {values.map(({ icon: Icon, title, desc }, i) => (
                <Col md={6} lg={3} key={i}>
                  <motion.div
                    variants={fadeUp}
                    whileHover={{ y: -6 }}
                    className="value-card"
                  >
                    <Icon className="value-icon" />
                    <h6>{title}</h6>
                    <p>{desc}</p>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* TIMELINE */}
      <section className="about-section light-bg">
        <Container>
          <motion.div
            className="section-heading-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-eyebrow">Our Journey</span>
            <h2>How we got here</h2>
          </motion.div>

          <div className="timeline">
            {timeline.map((t, i) => (
              <motion.div
                className="timeline-item"
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className="timeline-marker">
                  <span>{i + 1}</span>
                </div>
                <div className="timeline-content">
                  <span className="timeline-tag">{t.year}</span>
                  <h6>{t.title}</h6>
                  <p>{t.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <Container className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3>Let's build your market presence together</h3>
            <p>
              Talk to us about entering or scaling in Eastern India's liquor
              market.
            </p>
            <Button as={Link} to="/contact" className="cta-btn">
              Get In Touch <BsArrowRight className="ms-2" />
            </Button>
          </motion.div>
        </Container>
      </section>
    </>
  );
}