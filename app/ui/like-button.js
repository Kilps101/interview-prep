'use client';

import { useState } from "react";
import styles from "./page.module.css";

export default function LikeButton() {
  const [likes, setLikes] = useState(0);

  function handleLike() {
    setLikes(likes + 1);
  }

  return (
    <a onClick={handleLike} className={styles.secondary} target="_blank" rel="noopener noreferrer">
      Like ({likes})
    </a>
  );
}
