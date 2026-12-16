import styles from "./controls.module.css";
import Image from "next/image";
export function Avatar({ source }: { source: string }) {
  return (
    <Image
      unoptimized
      alt=""
      width={24}
      height={24}
      src={"/assets/images/" + source + "-avatar.png"}
      className={styles.avatar}
    />
  );
}
