import React from 'react';
import { Box, Typography, Card, CardContent, Link } from '@mui/material';
import { Helmet } from 'react-helmet';
import styles from '../styles/About.module.css';

function About() {
  return (
    <>
      {/* ===== SEO META TAGS ===== */}
      <Helmet>
        <title>About Priti Ranjan Khatua | Student & Aspiring Web Developer</title>

        <meta
          name="description"
          content="Learn more about Priti Ranjan Khatua, a BSc student at Gangadhar Meher University and an aspiring web developer interning at AediaX."
        />

        <meta
          name="keywords"
          content="Priti Ranjan Khatua, Web Developer, Student Developer, AediaX Intern, HTML CSS JavaScript"
        />

        <meta name="author" content="Priti Ranjan Khatua" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta property="og:title" content="About Priti Ranjan Khatua" />
        <meta
          property="og:description"
          content="Student & aspiring web developer skilled in HTML, CSS, JavaScript, Java, Python, and C++."
        />
        <meta property="og:type" content="profile" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Priti Ranjan Khatua | Web Developer" />
        <meta
          name="twitter:description"
          content="Aspiring Web Developer | HTML | CSS | JavaScript | AediaX Intern"
        />
      </Helmet>

      {/* ===== PAGE CONTENT ===== */}
      <Box className={styles.aboutContainer}>

        <Typography variant="h2" className={styles.title}>
          About Me
        </Typography>

        <Typography variant="h5" className={styles.subtitle}>
          Student & Aspiring Web Developer
        </Typography>

        {/* Biography */}
        <Typography className={styles.bio}>
          I am <strong>Priti Ranjan Khatua</strong>, a student and aspiring web developer.
          I am currently pursuing <strong>BSc (1st Year)</strong> at
          <strong> Gangadhar Meher University, Sambalpur</strong> (2023–2026).
        </Typography>

        <Typography className={styles.bio}>
          I am doing an internship at <strong>AediaX</strong>, where I am gaining
          practical experience in web development and real-world projects.
        </Typography>

        <Typography className={styles.bio}>
          I am passionate about web design and development and enjoy building
          clean, responsive, and user-friendly websites.
        </Typography>

        {/* Cards */}
        <Box className={styles.cardContainer}>

          {/* Skills */}
          <Card className={styles.card}>
            <CardContent>
              <Typography variant="h6" className={styles.cardTitle}>
                Technical Skills
              </Typography>

              <Typography className={styles.cardText}>
                HTML, CSS, JavaScript, Java, Python, C++, XML, Web Design, Web Development
              </Typography>
            </CardContent>
          </Card>

          {/* Education */}
          <Card className={styles.card}>
            <CardContent>
              <Typography variant="h6" className={styles.cardTitle}>
                Education
              </Typography>

              <Typography className={styles.cardText}>
                BSc – 1st Year <br />
                Gangadhar Meher University, Sambalpur <br />
                (2023 – 2026)
              </Typography>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card className={styles.card}>
            <CardContent>
              <Typography variant="h6" className={styles.cardTitle}>
                Connect With Me
              </Typography>

              <Typography className={styles.cardText}>
                Email:{' '}
                <Link href="mailto:papunkhatua59@gmail.com">
                  papunkhatua59@gmail.com
                </Link>
                <br />
                LinkedIn:{' '}
                <Link
                  href="https://www.linkedin.com/in/papun-khatua-58b99339b"
                  target="_blank"
                >
                  papun-khatua
                </Link>
                <br />
                GitHub:{' '}
                <Link
                  href="https://github.com/papunkhatua59-HAO"
                  target="_blank"
                >
                  papunkhatua59-HAO
                </Link>
              </Typography>
            </CardContent>
          </Card>

        </Box>
      </Box>
    </>
  );
}

export default About;
