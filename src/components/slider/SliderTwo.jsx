import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import styles from "./SliderTwo.module.css";

const SliderTwo = () => {

    let products = [
        {
            id: 1,
            title: "Classic Shoes",
            price: "$85",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
        },
        {
            id: 2,
            title: "Modern Watch",
            price: "$120",
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
        },
        {
            id: 3,
            title: "Headphones",
            price: "$95",
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
        },
        {
            id: 4,
            title: "Camera",
            price: "$250",
            image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32"
        },
        {
            id: 5,
            title: "Backpack",
            price: "$65",
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62"
        },
        {
            id: 6,
            title: "Sunglasses",
            price: "$45",
            image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083"
        }
    ];

    return (
        <section className={styles.productSection}>

            <div className={styles.sectionHeader}>
                <div>
                    <span>OUR COLLECTION</span>
                    <h2>Popular Products</h2>
                    <p>Discover our most popular products.</p>
                </div>

                <div className={styles.sliderButtons}>
                    <button className="product-prev">←</button>
                    <button className="product-next">→</button>
                </div>
            </div>

            <Swiper
                modules={[Navigation, Autoplay]}
                navigation={{
                    prevEl: ".product-prev",
                    nextEl: ".product-next"
                }}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false
                }}
                loop={true}
                spaceBetween={25}
                slidesPerView={3}
                breakpoints={{
                    0: {
                        slidesPerView: 1
                    },
                    576: {
                        slidesPerView: 2
                    },
                    992: {
                        slidesPerView: 3
                    }
                }}
                className={styles.productSwiper}
            >

                {products.map((item) => {
                    return (
                        <SwiperSlide key={item.id}>

                            <div className={styles.productCard}>

                                <div className={styles.imageBox}>
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                    />
                                </div>

                                <div className={styles.productInfo}>
                                    <h3>{item.title}</h3>

                                    <div className={styles.productBottom}>
                                        <span>{item.price}</span>
                                        <button>View Product</button>
                                    </div>
                                </div>

                            </div>

                        </SwiperSlide>
                    );
                })}

            </Swiper>

        </section>
    );
};

export default SliderTwo;