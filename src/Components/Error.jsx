import { useState } from "react";
import styles from "./error.module.css";

export default function Error({ message }) {
  return (
    <div className={styles.body}>
      <p>{message}</p>
    </div>
  );
}
