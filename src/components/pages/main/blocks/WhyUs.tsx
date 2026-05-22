import AOS from 'aos';
import 'aos/dist/aos.css';
import {useEffect} from "react";

const WhyUs = () => {
    useEffect(() => {
        AOS.init({
            disable: false,
            once: true,
        });
    }, []);
    return (
        <div className="why-us">
            <div
                data-aos="flip-up"
                data-aos-offset="150"
                data-aos-duration="1000"
                className="why-us-title">Why choose
                <span className="text-text_accent"> us?</span>
            </div>
            <div className="flex flex-col gap-4">
                <div
                    data-aos="fade-right"
                    data-aos-offset="150"
                    data-aos-duration="1000"
                    className="why-us-description">Large companies choose us because we offer solutions that promote
                    growth
                    and success. Our experience, professionalism and innovative approaches make us a reliable partner.
                    We
                    create individual strategies tailored to the specific needs and goals of each client.
                </div>
                <div
                    data-aos="fade-right"
                    data-aos-offset="150"
                    data-aos-duration="1000"
                    className="why-us-description">Our team is ready to solve the most complex problems and deliver
                    results. With us, large companies achieve outstanding results and leave competitors behind.
                </div>
            </div>
        </div>
    );
};

export default WhyUs;