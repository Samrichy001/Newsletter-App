import { useState } from "react";
import styles from "./stayupdated.module.css";
import iconList from "../assets/icon-list.svg";
import Popup from "./Popup";
import Error from "./Error";

export default function StayUpdated({ mail, setShowPopup, setMail }) {
  const [error, setError] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const mailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (mail != "") {
      if (!mailRegex.test(mail)) {
        setError(true);
        setShowPopup(false);
        return;
      }

      setError(false);
      setShowPopup(true);
    }
  }

  return (
    <div>
      <div className={styles.body}>
        <div className={styles.headtext}>
          <h1>Stay updated!</h1>
        </div>
        <div className={styles.lists}>
          <p>Join 60,000+ product managers recieve monthly updates on:</p>
          <div className={styles.listContainer}>
            <p className={styles.parags}>
              <img src={iconList} alt="" />{" "}
              <span>product discovery and building what matters</span>
            </p>
            <p className={styles.parags}>
              <img src={iconList} alt="" />{" "}
              <span>Measuring to ensure updates are a success</span>
            </p>
            <p className={styles.parags}>
              <img src={iconList} alt="" /> <span>And much more!</span>
            </p>
          </div>
        </div>
        <div className={styles.forms}>
          <form action="" onSubmit={handleSubmit} noValidate>
            <div className={styles.label}>
              <strong>Email address</strong>{" "}
              {error && <Error message="Valid email required" />}
            </div>
            <div className={styles.inputField}>
              <input
                type="email"
                placeholder="email@company.com"
                onChange={(e) => {
                  setMail(e.target.value);
                  setError(false);
                }}
                className={error ? styles.inputError : styles.firstInput}
              />
            </div>

            <input
              type="submit"
              value="Subscribe to monthly newsletter"
              className={styles.secondInput}
              required
            />
          </form>
        </div>
      </div>
    </div>
  );
}
