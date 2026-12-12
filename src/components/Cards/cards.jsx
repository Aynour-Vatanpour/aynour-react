import styles from "./cards.module.css";

const Cards = () => {

    let cards = [
        {
            id: 1,
            title: "Laptop",
            description: "Powerful laptop for work and study.",
            price: "$500",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiYkC8ZQAf8hKKox-V5ZQpZb3i1eBG7KX0E9tNaQYNPg&s"
        },
        {
            id: 2,
            title: "Smartphone",
            description: "Modern smartphone with amazing features.",
            price: "$300",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5sbYeUPs-ECASz1JS0r-Poay-qUtkQ0NolB9Y7zq6FQ&s=10"
        },
        {
            id: 3,
            title: "Headphones",
            description: "Enjoy high quality sound and music.",
            price: "$100",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8kZ7XG6pVlM48sbQFIMat2dVnpPO13gwRzpsQz9R2Jg&s=10"
        },
        {
            id: 4,
            title: "Camera",
            description: "Capture your favorite moments.",
            price: "$400",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhOe2BA7-TBZAt_Wi3VbJp5klTG1OA-7G9O1U8uB0yHYpRqxhb0kSPSg8&s=10"
        },
        {
            id: 5,
            title: "Watch",
            description: "A simple and elegant modern watch.",
            price: "$150",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRai7rmcSS3_XvwnZjpNUyJNpNScbmf-I8ItljGyfChw&s=10"
        },
        {
            id: 6,
            title: "Shoes",
            description: "Comfortable shoes for everyday use.",
            price: "$80",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0C1DfNoxGaOVqY-qVOTq3Fm-VVx0EOL9aiQ0NRlR2Vw&s=10"
        }
    ];

    return (
        <section className={styles.cardsSection}>
            <div className="container">

                <div className={styles.sectionTitle}>
                    <h2>Our Products</h2>
                    <p>Explore our latest collection</p>
                </div>

                <div className="row g-4">

                    {cards.map((item) => {
                        return (
                            <div className="col-12 col-sm-6 col-lg-4" key={item.id}>

                                <div className={styles.card}>
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                    />

                                    <div className={styles.cardInfo}>
                                        <h3>{item.title}</h3>

                                        <p>{item.description}</p>

                                        <div className={styles.cardBottom}>
                                            <span>{item.price}</span>
                                            <button>Buy Now</button>
                                        </div>
                                    </div>

                                </div>

                            </div>
                        );
                    })}

                </div>
            </div>
        </section>
    );
};

export default Cards;