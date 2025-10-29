import React from "react";
import styles from "./card.module.css";
import Image from "next/image";
import Link from "next/link";

const Card = () => {
    return (
    <div className={styles.container}>
        <div className={styles.imageContainer}>
                            <Image src="/p1.jpeg" alt="" fill className={styles.image}/>
                        </div>
                        <div className={styles.textContainer}>
                            <div className={styles.detail}>
                                <span className={styles.date}>10.29.2025 - </span>
                                <span className={styles.category}>CULTURE</span>
                            </div>
                            <Link href="/">
                            <h1>Culture eats Strategy like breakfast.</h1>
                            </Link>
                            <p className={styles.desc}>Words by Peter Drucker in his book.</p>
                            <Link href="/" className={styles.link}>Read More</Link>
                        </div>
    </div>) 
}

export default Card;