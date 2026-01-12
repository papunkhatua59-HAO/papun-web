import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Box, Typography, TextField, Button, Link } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import styles from '../styles/Contact.module.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mailto = `mailto:papunkhatua59@gmail.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;

    window.location.href = mailto;
  };

  return (
    <>
      {/* ===== SEO ===== */}
      <Helmet>
        <title>Contact | Priti Ranjan Khatua</title>
        <meta
          name="description"
          content="Contact Priti Ranjan Khatua for web development projects, internships, or collaboration."
        />
        <meta name="author" content="Priti Ranjan Khatua" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <Box className={styles.contactContainer}>
        <Typography variant="h2" className={styles.title}>
          Contact Me
        </Typography>

        <Typography className={styles.subtitle}>
          Feel free to reach out for projects, internships, or collaboration.
        </Typography>

        {/* ===== Contact Info ===== */}
        <Box className={styles.contactInfo}>
          <Typography>
            <EmailIcon fontSize="small" />{' '}
            <strong>Email:</strong>{' '}
            <Link href="mailto:papunkhatua59@gmail.com">
              papunkhatua59@gmail.com
            </Link>
          </Typography>

          <Typography>
            <WhatsAppIcon fontSize="small" />{' '}
            <Link
              href="https://wa.me/917848876488"
              target="_blank"
              underline="none"
            >
              +91 78488 76488
            </Link>
          </Typography>

          <Typography>
            <LinkedInIcon fontSize="small" />{' '}
            <Link
              href="https://www.linkedin.com/in/papun-khatua-58b99339b"
              target="_blank"
            >
              LinkedIn Profile
            </Link>
          </Typography>
        </Box>

        {/* ===== Contact Form ===== */}
        <Box className={styles.formWrapper}>
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className={styles.input}
            />

            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className={styles.input}
            />

            <TextField
              fullWidth
              label="Subject"
              name="subject"
              required
              value={formData.subject}
              onChange={handleChange}
              className={styles.input}
            />

            <TextField
              fullWidth
              label="Message"
              name="message"
              multiline
              rows={4}
              required
              value={formData.message}
              onChange={handleChange}
              className={styles.input}
            />

            <Button type="submit" className={styles.submitButton}>
              Send Message
            </Button>
          </form>
        </Box>
      </Box>
    </>
  );
}

export default Contact;
