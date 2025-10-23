// Pets.jsx
import React from "react";
import styles from "./Pets.module.css";

/**
 * Props:
 * - name: string (название проекта)
 * - imageSrc: string (ссылка на картинку)
 * - description: string (описание проекта)
 * - href: string (ссылка на проект)
 */
const Pets = ({ name, imageSrc, description, href }) => {
  return (
    <a
      className={styles.card}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className={styles.glow} />
      <div className={styles.borderGlow} />

      <div className={styles.thumbWrap}>
        <img src={imageSrc} alt={`${name} проект`} className={styles.thumb} />
      </div>

      <div className={styles.meta}>
        <h3 className={styles.title}>{name}</h3>
        <p className={styles.desc}>{description}</p>
      </div>

      <div className={styles.chev} aria-hidden="true">↗</div>
    </a>
  );
};

export default Pets;