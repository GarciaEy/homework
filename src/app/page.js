import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <nav className={styles.navbar}>
        <a href="#" style={{ marginRight: "20px", color: "#bceff1" }}>
          Home
        </a>
        <a href="#" style={{ marginRight: "20px", color: "#bce5f1" }}>
          Products
        </a>
        <a href="#" style={{ color: "#bce5f1" }}>
          contact
        </a>
      </nav>

      <main className={styles.main}>
        <h1 className={styles.heading}>Welcome to Online Store</h1>

        <div className={styles.products}>
          <div className={styles.productCard}>
            <Image
              src="/image.png"
              alt="Product 1"
              width={200}
              height={200}
              className={styles.productImage}
            />
            <h2 className={styles.productTitle} style={{ color: "#a4303f" }}>
              Product 1
            </h2>
            <p className={styles.productPrice} style={{ color: "#bce5f1" }}>
              $29.99
            </p>
          </div>
          <div className={styles.productCard}>
            <Image
              src="/image-2.png"
              alt="Product 2"
              width={200}
              height={200}
              className={styles.productImage}
            />
            <h2 className={styles.productTitle} style={{ color: "#a4303f" }}>
              Product 2
            </h2>
            <p className={styles.productPrice} style={{ color: "#bce5f1" }}>
              $39.99
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
