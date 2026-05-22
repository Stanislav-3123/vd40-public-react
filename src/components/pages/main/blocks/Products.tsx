import {useEffect} from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';

const Products = () => {
    useEffect(() => {
        AOS.init({
            disable: false,
            once: true,
        });
    }, []);
    return (
        <div className="products">
            <div
                data-aos="flip-down"
                data-aos-offset="100"
                data-aos-duration="1000"
                className="products_title">We work with trusted
                <span className="text-text_accent"> igaming </span>products
            </div>
            <div
                data-aos="flip-up"
                data-aos-offset="100"
                data-aos-duration="1000"
                data-aos-delay="200"
                className="products_description">
                Media buying as we perform it is the art of achieving results. We are a cool team that knows how to make your advertising stand out.
            </div>
            <img
                data-aos="flip-right"
                data-aos-offset="100"
                data-aos-duration="1000"
                src="/images/Image footer.png" alt="" className="products_img"/>
        </div>
    );
};

export default Products;