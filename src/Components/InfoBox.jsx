import styles from "./InfoBox.module.css";

function InfoBox(props) {
  return (
    <div className={styles.infoBox}>
      <h2 className={styles.infoTitle}>{props.title}</h2>
      <p className={styles.infoMessage}>{props.message}</p>
    </div>
  );
}

export default InfoBox;