import React from 'react';
import styles from './featured.module.css';
import Image from 'next/image';

const Featured = () => {
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>
                <b>Hey, Tito Mwenda here!</b> Discover my stories and creative ideas.
            </h1>
            <div className={styles.post}>
                <div className={styles.imgContainer}>
                    <Image src="/p1.jpeg" alt="" fill className={styles.image}/>
                </div>
            <div className={styles.textContainer}> 
                <h1 className={styles.postTitle}> Check out some of my best creative ideas.</h1>
                <p className={styles.postDesc}>
                    My works is about my economist thoughts, creative ideas, business ventures, cars, bedtime stories, new movies
                    and tech reviews. I love to share my ideas with the world and inspire others to think outside the box.
                </p>
                <button className={styles.button}>Read More</button>
            </div>
            </div>
        </div>
    )
}

export default Featured;