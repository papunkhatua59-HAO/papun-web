import React from 'react';
import { Helmet } from 'react-helmet';
import { Box, Typography, Card, CardContent, Chip, Link } from '@mui/material';
import LanguageIcon from '@mui/icons-material/Language';
import styles from '../styles/Projects.module.css';

const TechStack = ({ tech }) => (
  <Box className={styles.tech}>
    {tech.map((t, i) => (
      <Chip
        key={i}
        label={t}
        size="small"
        style={{ color: 'rgb(66, 201, 255)' }}
      />
    ))}
  </Box>
);

function Projects() {
  const project = {
    title: "Coaching Institute Website",
    description:
      "A minor project developed for a coaching institute to showcase courses, facilities, and contact information. The website is responsive and user-friendly, focusing on clean design and accessibility.",
    tech: ['HTML', 'CSS'],
    link: "https://papunkhatua59-hao.github.io/EDUCATIONAL-WEBSITE/",
    icon: <LanguageIcon className={styles.icon} />,
    color: styles.blue
  };

  return (
    <>
      <Helmet>
        <title>Projects | Priti Ranjan Khatua</title>
        <meta
          name="description"
          content="Projects by Priti Ranjan Khatua including a coaching institute website built using HTML and CSS."
        />
        <meta
          name="keywords"
          content="Priti Ranjan Khatua projects, HTML CSS project, coaching institute website, student web developer"
        />
        <meta name="author" content="Priti Ranjan Khatua" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <Box className={styles.container}>
        <Typography variant="h3" className={styles.title}>
          My Projects
        </Typography>

        <Typography className={styles.subtitle}>
          Academic and personal projects developed using web technologies
        </Typography>

        <Box className={styles.cards}>
          <Card className={`${styles.card} ${project.color}`}>
            <CardContent>
              {project.icon}
              <Typography className={styles.cardTitle}>
                {project.title}
              </Typography>

              <Typography className={styles.text}>
                {project.description}
              </Typography>

              <TechStack tech={project.tech} />

              {project.link && (
                <Link
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Project
                </Link>
              )}
            </CardContent>
          </Card>
        </Box>
      </Box>
    </>
  );
}

export default Projects;
