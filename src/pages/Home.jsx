import React, { useEffect, useState } from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';
import PritiImage from "../assets/papun1.png"; // 👉 put your image here
import styles from '../styles/Home.module.css';

/* Professional Roles */
const roles = [
  'Aspiring Web Developer',
  'Frontend Developer',
  'Web Designer',
  'Student Developer',
];

function Home() {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const currentIndex = loopNum % roles.length;
    const fullText = roles[currentIndex];

    const handleTyping = () => {
      setDisplayText(prev =>
        isDeleting
          ? fullText.substring(0, prev.length - 1)
          : fullText.substring(0, prev.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && displayText === fullText) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setLoopNum(prev => prev + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, loopNum, typingSpeed]);

  return (
    <Box className={styles.homeContainer}>
      <Box className={styles.contentWrapper}>

        {/* LEFT CONTENT */}
        <Box className={styles.textSection}>
          <Typography variant="h5" className={styles.greeting}>
            Hello, I'm
          </Typography>

          <Typography variant="h2" className={styles.name}>
            Priti Ranjan Khatua
          </Typography>

          <Typography variant="h4" className={styles.role}>
            <span className={styles.highlight}>
              {displayText}
            </span>
          </Typography>

          <Typography variant="body1" className={styles.description}>
            I am a motivated student and aspiring web developer, currently pursuing
            BSc at Gangadhar Meher University, Sambalpur.
            I enjoy designing and developing responsive, user-friendly websites
            and continuously improving my technical skills.
          </Typography>

          <Button
            variant="contained"
            href="/about"
            className={styles.moreButton}
          >
            More About Me
          </Button>
        </Box>

        {/* RIGHT CONTENT */}
        <Box className={styles.imageSection}>
          <Paper
            elevation={10}
            className={styles.imageContainer}
          >
            <img
              src={PritiImage}
              alt="Priti Ranjan Khatua"
              className={styles.profileImage}
            />
          </Paper>
        </Box>

      </Box>
    </Box>
  );
}

export default Home;
