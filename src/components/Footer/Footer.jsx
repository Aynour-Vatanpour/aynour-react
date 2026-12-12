import styles from "./footer.module.css";

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className="container">

                <h2>SHOPLY</h2>

                <p>
                    Your favorite place to discover amazing products.
                </p>

                <div className={styles.footerLinks}>
                    <a href="#">Home</a>
                    <a href="#">Products</a>
                    <a href="#">About</a>
                    <a href="#">Contact</a>
                </div>

                <div className={styles.copyright}>
                    © 2026 SHOPLY. All rights reserved.
                </div>

            </div>
        </footer>
    );
};

export default Footer;