import React from 'react';
import { Helmet } from 'react-helmet';
import { Box, Typography, LinearProgress, Chip } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import WebIcon from '@mui/icons-material/Web';
import BuildIcon from '@mui/icons-material/Build';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';
import StorageIcon from '@mui/icons-material/Storage';

import styles from '../styles/Skills.module.css';

/* Technical Skills */
const technicalSkills = [
  { name: 'HTML', level: 90, icon: <CodeIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'CSS', level: 85, icon: <CodeIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'JavaScript', level: 80, icon: <CodeIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'React', level: 75, icon: <WebIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'Java', level: 70, icon: <BuildIcon className={styles.skillIcon} />, category: 'Programming' },
  { name: 'Python', level: 70, icon: <BuildIcon className={styles.skillIcon} />, category: 'Programming' },
  { name: 'C++', level: 65, icon: <BuildIcon className={styles.skillIcon} />, category: 'Programming' },
  { name: 'XML', level: 60, icon: <StorageIcon className={styles.skillIcon} />, category: 'Markup' },
];

/* Professional Skills */
const professionalSkills = [
  { name: 'Problem Solving', level: 85, icon: <CodeIcon className={styles.skillIcon} /> },
  { name: 'Creativity', level: 88, icon: <EmojiObjectsIcon className={styles.skillIcon} /> },
  { name: 'Teamwork', level: 90, icon: <BuildIcon className={styles.skillIcon} /> },
  { name: 'Communication', level: 80, icon: <EmojiObjectsIcon className={styles.skillIcon} /> },
  { name: 'Time Management', level: 85, icon: <BuildIcon className={styles.skillIcon} /> },
];

/* Tools & Platforms */
const toolsAndPlatforms = [
  { name: 'VS Code' },
  { name: 'GitHub' },
  { name: 'Figma (Basic)' },
];

function Skills() {
  return (
    <>
      <Helmet>
        <title>Skills | Priti Ranjan Khatua</title>
        <meta
          name="description"
          content="Skills of Priti Ranjan Khatua – Student and aspiring web developer skilled in HTML, CSS, JavaScript, React, Java, Python, and C++."
        />
        <meta name="author" content="Priti Ranjan Khatua" />
      </Helmet>

      <Box className={styles.container}>
        <Typography variant="h2" className={styles.title}>
          My Skills
        </Typography>

        <Typography className={styles.subtitle}>
          Technical skills, programming knowledge, and professional strengths
        </Typography>

        {/* Technical Skills */}
        <Box className={styles.section}>
          <Typography variant="h4" className={styles.sectionTitle}>
            Technical Skills
          </Typography>

          <Box className={styles.skillsList}>
            {technicalSkills.map((skill, i) => (
              <Box key={i} className={styles.skillItem}>
                <Box className={styles.skillNameIcon}>
                  <span aria-hidden="true">{skill.icon}</span>
                  <Typography className={styles.skillName}>
                    {skill.name}
                  </Typography>
                </Box>

                <Box className={styles.progressContainer}>
                  <LinearProgress
                    variant="determinate"
                    value={skill.level}
                    className={styles.progressBar}
                  />
                  <Typography className={styles.skillLevel}>
                    {skill.level}%
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Professional Skills */}
        <Box className={styles.section}>
          <Typography variant="h4" className={styles.sectionTitle}>
            Professional Skills
          </Typography>

          <Box className={styles.skillsList}>
            {professionalSkills.map((skill, i) => (
              <Box key={i} className={styles.skillItem}>
                <Box className={styles.skillNameIcon}>
                  <span aria-hidden="true">{skill.icon}</span>
                  <Typography className={styles.skillName}>
                    {skill.name}
                  </Typography>
                </Box>

                <Box className={styles.progressContainer}>
                  <LinearProgress
                    variant="determinate"
                    value={skill.level}
                    className={styles.progressBar}
                  />
                  <Typography className={styles.skillLevel}>
                    {skill.level}%
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Tools */}
        <Box className={styles.section}>
          <Typography variant="h4" className={styles.sectionTitle}>
            Tools & Platforms
          </Typography>

          <Box className={styles.tools}>
            {toolsAndPlatforms.map((tool, i) => (
              <Chip
                key={i}
                label={tool.name}
                color="primary"
                className={styles.toolChip}
              />
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default Skills;
