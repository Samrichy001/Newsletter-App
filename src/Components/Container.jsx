import styles from "./container.module.css";
import Image from "./Image";
import StayUpdated from "./stayUpdated";

export default function Container({ mail, showPopup, setShowPopup, setMail }) {
  return (
    <div>
      <div className={styles.box}>
        <div className={styles.images}>
          <Image />
        </div>
        <div className={styles.texts}>
          <StayUpdated
            mail={mail}
            showPopup={showPopup}
            setShowPopup={setShowPopup}
            setMail={setMail}
            className={styles.pics}
          />
        </div>
      </div>
    </div>
  );
}
