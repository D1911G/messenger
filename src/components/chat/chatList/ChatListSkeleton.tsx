import styles from "./ChatListSkeleton.module.css";

export default function ChatListSkeleton() {
  return (
    <div className={styles.list}>
      {Array(6)
        .fill(null)
        .map((_, i) => (
          <div key={i} className={styles.item}>
            <div className={styles.avatar} />
            <div className={styles.text}>
              <div className={styles.name} />
              <div className={styles.message} />
            </div>
          </div>
        ))}
    </div>
  );
}
