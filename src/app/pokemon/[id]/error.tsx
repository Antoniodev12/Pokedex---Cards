"use client"
import Link from "next/link";
import styles from "./page.module.css";

export default function Error(){
    return(
        <main className={styles.main}>
            <h1 className={styles.title}>Error!</h1>
            <p className={styles.description}>Algum erro ocorreu!</p>
            <Link href="/" className={styles.link}>Home</Link>
        </main>
    )
}