import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaFileSignature,
  FaChartLine,
  FaWarehouse,
  FaUsers,
  FaHandshake,
  FaBullhorn,
} from "react-icons/fa";
import { BsArrowRight, BsCheck2 } from "react-icons/bs";
import "../styles/services.css";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const services = [
  {
    icon: <FaFileSignature />,
    number: "01",
    title: "OSBCL Registration & Compliance",
    desc: "End-to-end support for registrations, documentation, and excise compliance.",
    points: ["License documentation", "Excise regulation handling", "Renewal tracking"],
  },
  {
    icon: <FaChartLine />,
    number: "02",
    title: "Sales & Beat Planning",
    desc: "Market-wise beat plans designed for maximum retail penetration.",
    points: ["Route optimization", "Retail coverage mapping", "Territory-wise targets"],
  },
  {
    icon: <FaWarehouse />,
    number: "03",
    title: "Depot-wise Stock Planning",
    desc: "Optimized stock planning aligned with demand and depot movement.",
    points: ["Demand forecasting", "Inventory alignment", "Depot movement tracking"],
  },
  {
    icon: <FaUsers />,
    number: "04",
    title: "Manpower Planning & Recruitment",
    desc: "Recruitment and deployment of sales teams for on-ground execution.",
    points: ["Team recruitment", "Training & onboarding", "Field deployment"],
  },
  {
    icon: <FaHandshake />,
    number: "05",
    title: "Market Claims & Settlements",
    desc: "Structured handling of claims and trade settlements.",
    points: ["Claims documentation", "Settlement tracking", "Dispute resolution"],
  },
  {
    icon: <FaBullhorn />,
    number: "06",
    title: "Marketing Activity Execution",
    desc: "Planning and execution of visibility and brand activation programs.",
    points: ["Brand activations", "Retail visibility drives", "Campaign execution"],
  },
];

const included = [
  "Dedicated account manager",
  "Monthly performance reporting",
  "Regional compliance updates",
  "On-call field support",
];

export default function Services() {
  return (
    <>
      {/* PAGE HEADER */}
      <section className="services-hero">
        <div className="services-hero-orb" />
        <Container>
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="text-center"
          >
            <motion.span className="section-eyebrow light" variants={fadeUp}>
              What We Do
            </motion.span>
            <motion.h1 variants={fadeUp} className="services-hero-title">
              Our Services
            </motion.h1>
            <motion.p variants={fadeUp} className="services-hero-subtitle">
              Full-spectrum sales, compliance, and market execution support
              for liquor brands operating across Eastern India.
            </motion.p>
          </motion.div>
        </Container>
      </section>

      {/* SERVICES LIST — alternating layout */}
      <section className="services-section">
        <Container>
          {services.map((service, i) => (
            <motion.div
              key={i}
              className={`service-row ${i % 2 === 1 ? "reversed" : ""}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <div className="service-row-number">{service.number}</div>

              <div className="service-row-content">
                <div className="service-row-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>

                <ul className="service-row-points">
                  {service.points.map((point, j) => (
                    <li key={j}>
                      <BsCheck2 className="point-check" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </Container>
      </section>

      {/* INCLUDED STRIP */}
      <section className="services-included">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={4}>
              <span className="section-eyebrow light">Every Engagement</span>
              <h4>What's included, always</h4>
            </Col>
            <Col lg={8}>
              <motion.div
                className="included-grid"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={stagger}
              >
                {included.map((item, i) => (
                  <motion.div className="included-item" key={i} variants={fadeUp}>
                    <BsCheck2 className="point-check gold" />
                    <span>{item}</span>
                  </motion.div>
                ))}
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <Container className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3>Not sure where to start?</h3>
            <p>
              Tell us about your brand and we'll recommend the right mix of
              services for your market entry or growth stage.
            </p>
            <Button as={Link} to="/contact" className="cta-btn">
              Talk To Us <BsArrowRight className="ms-2" />
            </Button>
          </motion.div>
        </Container>
      </section>
    </>
  );
}