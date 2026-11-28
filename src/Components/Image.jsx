import desktop from "../assets/illustration-sign-up-desktop.svg";
import mobile from "../assets/illustration-sign-up-mobile.svg";
import tablet from "../assets/illustration-sign-up-tablet.svg";
import styles from "./image.module.css";
export default function Image() {
  return (
    <div>
      <div className={styles.desktopPic}>
        <img src={desktop} alt="" />
      </div>
      <div className={styles.mobilePic}>
        <img src={mobile} alt="" />
      </div>
      <div className={styles.tabletPic}>
        <img src={tablet} alt="" />
      </div>
    </div>
  );
}
