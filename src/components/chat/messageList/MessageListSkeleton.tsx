import styles from "./MessageListSkeleton.module.css";

export default function MessageListSkeleton() {
  return (
    <div className={styles.list}>
      {Array(5)
        .fill(null)
        .map((_, i) => (
          <div
            key={i}
            className={`${styles.bubble} ${i % 2 === 0 ? styles.left : styles.right}`}
          >
            <div className={styles.line} />
            <div className={styles.lineShort} />
          </div>
        ))}
    </div>
  );
}
