import React from 'react';
import { Helmet } from 'react-helmet';
import { Box, Typography, Card, CardContent, Chip } from '@mui/material';
import WebIcon from '@mui/icons-material/Language';
import styles from '../styles/Services.module.css';

const Tech = ({ items }) => (
  <Box className={styles.tech}>
    {items.map((item, i) => (
      <Chip
        key={i}
        label={item}
        size="small"
        style={{ color: 'rgb(66, 201, 255)' }}
        aria-label={`Technology: ${item}`}
      />
    ))}
  </Box>
);

function Services() {
  const service = {
    title: "Web Design & Development",
    description:
      "Design and development of responsive and user-friendly websites using modern web technologies. Suitable for student projects, coaching institutes, and personal portfolios.",
    tech: ['HTML', 'CSS', 'JavaScript', 'React'],
    icon: <WebIcon className={styles.icon} />,
    color: styles.blue,
    category: "Web Development"
  };

  return (
    <>
      <Helmet>
        <title>Web Development | Priti Ranjan Khatua</title>
        <meta
          name="description"
          content="Web development services by Priti Ranjan Khatua, student and aspiring web developer skilled in HTML, CSS, JavaScript, and React."
        />
        <meta
          name="keywords"
          content="Priti Ranjan Khatua web developer, student web developer, HTML CSS JavaScript, React projects"
        />
        <meta name="author" content="Priti Ranjan Khatua" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <Box className={styles.container}>
        <Typography variant="h3" className={styles.title}>
          Services
        </Typography>

        <Typography className={styles.subtitle}>
          Simple, responsive, and modern websites for learning and practice
        </Typography>

        <Box className={styles.cards}>
          <Card
            className={`${styles.card} ${service.color}`}
            itemScope
            itemType="https://schema.org/Service"
            aria-labelledby="service-title-0"
          >
            <CardContent>
              <div aria-hidden="true">{service.icon}</div>

              <Typography
                id="service-title-0"
                className={styles.cardTitle}
                itemProp="name"
              >
                {service.title}
              </Typography>

              <Typography
                className={styles.text}
                itemProp="description"
              >
                {service.description}
              </Typography>

              <Box itemProp="serviceType" style={{ display: 'none' }}>
                {service.tech.join(', ')}
              </Box>

              <Box itemProp="category" style={{ display: 'none' }}>
                {service.category}
              </Box>

              <Tech items={service.tech} />
            </CardContent>
          </Card>
        </Box>
      </Box>
    </>
  );
}

export default Services;
