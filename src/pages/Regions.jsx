import { Container, Row, Col } from "react-bootstrap";
import { useState } from "react";
import { motion } from "framer-motion";
import { BsGeoAltFill } from "react-icons/bs";
import RegionsMapLeaflet from "../components/RegionsMapLeaflet";
import "../styles/regions.css";

const REGIONS = [
  {
    key: "Odisha",
    label: "Odisha",
    note: "Head Office · Bhubaneswar",
  },
  {
    key: "Jharkhand",
    label: "Jharkhand",
    note: "Regional Coverage ",
  },
  {
    key: "West Bengal",
    label: "West Bengal",
    note: "Distribution Hub",
  },
  {
    key: "Assam",
    label: "Assam",
    note: "Regional Coverage",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export default function Regions() {
  const [activeRegion, setActiveRegion] = useState("ALL");

  return (
    <section className="regions-section">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="text-center regions-header"
        >
          <motion.span className="section-eyebrow" variants={fadeUp}>
            Where We Operate
          </motion.span>
          <motion.h2 variants={fadeUp}>Regions of Operation</motion.h2>
          <motion.p variants={fadeUp} className="regions-subtitle">
            From our head office in Odisha to distribution and coverage
            across Eastern India, we bring brands closer to every market
            that matters.
          </motion.p>
        </motion.div>

        <Row className="g-5 align-items-center regions-body">
          {/* LEFT: STATE LIST */}
          <Col lg={4}>
            <motion.div
              className="region-card-list"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
            >
              <motion.div
                className={`region-card ${activeRegion === "ALL" ? "active" : ""}`}
                variants={fadeUp}
                onClick={() => setActiveRegion("ALL")}
              >
                <div className="region-card-icon">
                  <BsGeoAltFill />
                </div>
                <div>
                  <span className="region-card-label">All Regions</span>
                  <p className="region-card-note">View full footprint</p>
                </div>
              </motion.div>

              {REGIONS.map((region) => (
                <motion.div
                  key={region.key}
                  className={`region-card ${
                    activeRegion === region.key ? "active" : ""
                  }`}
                  variants={fadeUp}
                  onClick={() => setActiveRegion(region.key)}
                >
                  <div className="region-card-icon">
                    <BsGeoAltFill />
                  </div>
                  <div>
                    <span className="region-card-label">{region.label}</span>
                    <p className="region-card-note">{region.note}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </Col>

          {/* RIGHT: MAP */}
          <Col lg={8}>
            <motion.div
              className="map-wrapper"
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <RegionsMapLeaflet activeRegion={activeRegion} />
              <div className="map-legend">
                <span className="legend-dot active" /> Active Region
                <span className="legend-dot" /> Other States
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}