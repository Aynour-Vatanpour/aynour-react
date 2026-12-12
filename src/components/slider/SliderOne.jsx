import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import styles from "./SliderOne.module.css";

const SliderOne = () => {

    let slides = [
        {
            id: 1,
            title: "Discover Your Style",
            description: "Explore our latest collection and find your favorite style.",
            image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d"
        },
        {
            id: 2,
            title: "New Season, New Look",
            description: "Find something special for every moment.",
            image: "https://images.unsplash.com/photo-1483985988355-763728e1935b"
        },
        {
            id: 3,
            title: "Style That Defines You",
            description: "Create your own style with our exclusive collection.",
            image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8"
        }
    ];

    return (
        <section className={styles.sliderSection}>

            <Swiper
                modules={[Navigation, Autoplay]}
                navigation
                autoplay={{
                    delay: 3500,
                    disableOnInteraction: false
                }}
                loop={true}
                className={styles.mySwiper}
            >

                {slides.map((item) => {
                    return (
                        <SwiperSlide key={item.id}>

                            <div
                                className={styles.slide}
                                style={{ backgroundImage: `url(${item.image})` }}
                            >

                                <div className={styles.overlay}></div>

                                <div className={styles.slideInfo}>
                                    <h1>{item.title}</h1>
                                    <p>{item.description}</p>
                                    <button>Explore Now</button>
                                </div>

                            </div>

                        </SwiperSlide>
                    );
                })}

            </Swiper>

        </section>
    );
};

export default SliderOne;