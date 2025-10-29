import Link from "next/link";
import React from "react";
import Image from "next/image";
import styles from "./menuPosts.module.css";




const MenuPosts = ({withImage}) => {
    return (
            <div className={styles.items}>
                <Link href="/" className={styles.item}>
                {withImage && (<div className={styles.imageContainer}>
                    <Image src="/p1.jpeg" alt="" fill className={styles.image} />
                </div>)}
                <div className={styles.textContainer}>
                    <span className={`${styles.category} ${styles.travel}`} >Travel</span>
                    <h3 className={styles.postTitle} >Mount Kenya boasts one of the most amazing tourist destinations in Kenya.
                        With some of the parts in the Mount never explored.</h3>
                    <div className={styles.detail}>
                        <span className={styles.username}>Tito Mwenda</span>
                        <span className={styles.date}> - 10.29.2025</span>
                    </div>
                </div>
                </Link>
                <Link href="/" className={styles.item}>
                {withImage && <div className={styles.imageContainer}>
                    <Image src="/p1.jpeg" alt="" fill className={styles.image} />
                </div>}
                <div className={styles.textContainer}>
                    <span className={`${styles.category} ${styles.coding}`} >Coding</span>
                    <h3 className={styles.postTitle} >The Ameru people in Mount Kenya are among the leading communities in coding and computics.</h3>
                    <div className={styles.detail}>
                        <span className={styles.username}>Tito Mwenda</span>
                        <span className={styles.date}> - 10.29.2025</span>
                    </div>
                </div>
                </Link>
                <Link href="/" className={styles.item}>
                {withImage && <div className={styles.imageContainer}>
                    <Image src="/p1.jpeg" alt="" fill className={styles.image} />
                </div>}
                <div className={styles.textContainer}>
                    <span className={`${styles.category} ${styles.culture}`} >Culture</span>
                    <h3 className={styles.postTitle} >Male circumcision in Meru is sacred and regarded as one of the greatest honor for a man.</h3>
                    <div className={styles.detail}>
                        <span className={styles.username}>Tito Mwenda</span>
                        <span className={styles.date}> - 10.29.2025</span>
                    </div>
                </div>
                </Link>
                <Link href="/" className={styles.item}>
                {withImage && (<div className={styles.imageContainer}>
                    <Image src="/p1.jpeg" alt="" fill className={styles.image} />
                </div>)}
                <div className={styles.textContainer}>
                    <span className={`${styles.category} ${styles.food}`} >Food</span>
                    <h3 className={styles.postTitle} >Mukimo and ucuru bwa gukia are among the cultural food of the Ameru.</h3>
                    <div className={styles.detail}>
                        <span className={styles.username}>Tito Mwenda</span>
                        <span className={styles.date}> - 10.29.2025</span>
                    </div>
                </div>
                </Link>
            </div>
    )
}

export default MenuPosts;