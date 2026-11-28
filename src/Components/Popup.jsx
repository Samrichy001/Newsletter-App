import check from "../assets/icon-success.svg";
import styles from "./popup.module.css";

export default function Popup({ mail, setShowPopup, setMail }) {
  return (
    <div>
      <div className={styles.container}>
        <div>
          <img src={check} alt="" className={styles.image} />
        </div>
        <div>
          <h1>Thanks for subscribing!</h1>
          <p>
            A confirmation email has been sent to {mail}. Please open it and
            click the button inside to confirm your subscription
          </p>
        </div>
        <div>
          <button
            onClick={() => {
              (setShowPopup(false), setMail(""));
            }}
          >
            Dismiss message
          </button>
        </div>
      </div>
    </div>
  );
}
