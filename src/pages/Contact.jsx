import { useState } from "react";
import { Container, Row, Col, Button, Form, Alert } from "react-bootstrap";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  BsGeoAlt,
  BsTelephone,
  BsEnvelope,
  BsClock,
  BsSend,
  BsCheckCircle,
} from "react-icons/bs";
import "../styles/contact.css";

// Replace these with your actual EmailJS credentials
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";

emailjs.init(EMAILJS_PUBLIC_KEY);

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const contactDetails = [
  {
    icon: BsGeoAlt,
    label: "Office Address",
    value: "S3/334, Niladri Vihar, Bhubaneswar, Odisha",
  },
  {
    icon: BsTelephone,
    label: "Phone",
    value: "+91 76570 61595",
  },
  {
    icon: BsEnvelope,
    label: "Email",
    value: "eastindiaspirits@gmail.com",
  },
  {
    icon: BsClock,
    label: "Working Hours",
    value: "Mon – Sat, 10:00 AM – 7:00 PM",
  },
];

// ---- Validation helpers ----
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Allows optional +, spaces, dashes, parentheses; requires 7-15 digits overall
const PHONE_REGEX = /^[+]?[\d\s().-]{7,17}$/;

function validateField(name, value) {
  switch (name) {
    case "name":
      if (!value.trim()) return "Please enter your name.";
      if (value.trim().length < 2) return "Name looks too short.";
      return "";

    case "email":
      if (!value.trim()) return "Please enter your email.";
      if (!EMAIL_REGEX.test(value.trim())) return "Enter a valid email address.";
      return "";

    case "phone":
      // optional field — only validate format if something was typed
      if (value.trim() && !PHONE_REGEX.test(value.trim())) {
        return "Enter a valid phone number.";
      }
      return "";

    case "message":
      if (!value.trim()) return "Please enter a message.";
      if (value.trim().length < 10) return "Message should be at least 10 characters.";
      return "";

    default:
      return "";
  }
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    // live-validate only fields the user has already touched/blurred
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const validateAll = () => {
    const newErrors = {
      name: validateField("name", form.name),
      email: validateField("email", form.email),
      phone: validateField("phone", form.phone),
      message: validateField("message", form.message),
    };
    setErrors(newErrors);
    setTouched({ name: true, email: true, phone: true, message: true });
    return Object.values(newErrors).every((err) => !err);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (!validateAll()) {
      return;
    }

    setSending(true);

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || "Not provided",
        message: form.message.trim(),
        to_email: "eastindiaspirits@gmail.com",
      });

      setSubmitted(true);
      setForm({ name: "", email: "", phone: "", message: "" });
      setErrors({});
      setTouched({});
    } catch (err) {
      console.error("Email send failed:", err);
      setSubmitError(
        "Something went wrong sending your message. Please try again or email us directly."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {/* PAGE HEADER */}
      <section className="contact-hero">
        <div className="contact-hero-orb" />
        <Container>
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="text-center"
          >
            <motion.span className="section-eyebrow light" variants={fadeUp}>
              Get In Touch
            </motion.span>
            <motion.h1 variants={fadeUp} className="contact-hero-title">
              Contact Us
            </motion.h1>
            <motion.p variants={fadeUp} className="contact-hero-subtitle">
              Have a brand you'd like to bring into Eastern India? Let's
              talk about compliance, sales, and market execution.
            </motion.p>
          </motion.div>
        </Container>
      </section>

      {/* MAIN CONTACT SECTION */}
      <section className="contact-section">
        <Container>
          <Row className="g-5">
            {/* LEFT: DETAILS */}
            <Col lg={5}>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
              >
                <span className="section-eyebrow">Reach Us Directly</span>
                <h2>We'd love to hear from you</h2>
                <p className="contact-intro">
                  Whether it's a new brand launch, compliance query, or a
                  partnership discussion — our team responds promptly.
                </p>
              </motion.div>

              <motion.div
                className="contact-detail-list"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={stagger}
              >
                {contactDetails.map(({ icon: Icon, label, value }, i) => (
                  <motion.div className="contact-detail-item" key={i} variants={fadeUp}>
                    <div className="contact-detail-icon">
                      <Icon />
                    </div>
                    <div>
                      <span className="contact-detail-label">{label}</span>
                      <p className="contact-detail-value">{value}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </Col>

            {/* RIGHT: FORM */}
            <Col lg={7}>
              <motion.div
                className="contact-form-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
              >
                {!submitted ? (
                  <Form onSubmit={handleSubmit} noValidate>
                    {submitError && (
                      <Alert variant="danger" className="mb-3">
                        {submitError}
                      </Alert>
                    )}
                    <Row className="g-3">
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label>Full Name</Form.Label>
                          <Form.Control
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Your name"
                            disabled={sending}
                            isInvalid={touched.name && !!errors.name}
                            isValid={touched.name && !errors.name}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.name}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group>
                          <Form.Label>Phone</Form.Label>
                          <Form.Control
                            type="tel"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Your phone number"
                            disabled={sending}
                            isInvalid={touched.phone && !!errors.phone}
                            isValid={touched.phone && form.phone && !errors.phone}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.phone}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>

                      <Col xs={12}>
                        <Form.Group>
                          <Form.Label>Email</Form.Label>
                          <Form.Control
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="you@example.com"
                            disabled={sending}
                            isInvalid={touched.email && !!errors.email}
                            isValid={touched.email && !errors.email}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.email}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>

                      <Col xs={12}>
                        <Form.Group>
                          <Form.Label>Message</Form.Label>
                          <Form.Control
                            as="textarea"
                            rows={5}
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Tell us about your brand or enquiry..."
                            disabled={sending}
                            isInvalid={touched.message && !!errors.message}
                            isValid={touched.message && !errors.message}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.message}
                          </Form.Control.Feedback>
                        </Form.Group>
                      </Col>

                      <Col xs={12}>
                        <Button
                          type="submit"
                          className="cta-btn w-100 w-md-auto"
                          disabled={sending}
                        >
                          {sending ? "Sending..." : "Send Message"}{" "}
                          <BsSend className="ms-2" />
                        </Button>
                      </Col>
                    </Row>
                  </Form>
                ) : (
                  <motion.div
                    className="contact-success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <BsCheckCircle className="contact-success-icon" />
                    <h4>Message Sent</h4>
                    <p>
                      Thanks for reaching out — our team will get back to
                      you shortly.
                    </p>
                  </motion.div>
                )}
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* LOCATION STRIP */}
      <section className="contact-location">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={7}>
              <span className="section-eyebrow light">Find Us</span>
              <h4>Bhubaneswar, Odisha</h4>
              <p>S3/334, Niladri Vihar, Bhubaneswar, Odisha</p>
            </Col>
            <Col lg={5} className="text-lg-end">
              <Button
                as="a"
                href="https://www.google.com/maps/search/?api=1&query=S3%2F334+Niladri+Vihar+Bhubaneswar+Odisha"
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn cta-btn-light"
              >
                <BsGeoAlt className="me-2" /> Open in Maps
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}