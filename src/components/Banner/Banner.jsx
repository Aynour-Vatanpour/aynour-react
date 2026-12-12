import styles from "./banner.module.css";

const Banner = () => {

    let banner = [
        {
            id: 1,
            title: "Welcome to Our Website",
            description: "Discover the best products with us and enjoy a unique shopping experience.",
            button: "Shop Now",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVQvpprlpU0ZdoRzqtiVVqMmlXv7rBFNplPhpypcIoVYgaoVqFGk_SfoA&s=10"
        }
    ];

    return (
        <>
            {banner.map((item) => {
                return (
                    <section className={styles.banner} key={item.id}>
                        <div className="container">
                            <div className="row align-items-center">

                                <div className="col-lg-6">
                                    <div className={styles.bannerInfo}>

                                        <span>NEW COLLECTION</span>

                                        <h1>{item.title}</h1>

                                        <p>{item.description}</p>

                                        <button className={styles.bannerButton}>
                                            {item.button} →
                                        </button>

                                    </div>
                                </div>

                                <div className="col-lg-6">
                                    <div className={styles.imageBox}>
                                        <img
                                            src={item.image}
                                            alt="Collection"
                                        />
                                    </div>
                                </div>

                            </div>
                        </div>
                    </section>
                );
            })}
        </>
    );
};

export default Banner;