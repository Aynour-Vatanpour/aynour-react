
import Nav from "./components/Nav/Nav";
import Banner from "./components/Banner/Banner";
import Cards from "./components/Cards/cards";
import Footer from "./components/Footer/Footer";
import Slider from "./components/slider/SliderOne";
import SliderOne from "./components/slider/SliderTwo";
import SliderTwo from "./components/slider/SliderOne";

const App = () => {

    return (
        <>
            <Nav />
            <Banner />
             <SliderOne/>
            <Cards />
             <SliderTwo/>
            <Footer/>
           
        </>
    );

};

export default App;