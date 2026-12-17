import styles from "./Button.module.css"

export default function Button({ Icon, text }) {
  return (
    <button className={styles.primary_btn}>
      {Icon ? <Icon fontSize="20px"/> : ""}
      {text}
    </button>
  );
}
