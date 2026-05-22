import ScrollButton from "../../../buttons/ScrollButton.tsx";
import AOS from 'aos';
import 'aos/dist/aos.css';
import {useEffect} from "react";

const DreamJob = () => {
    useEffect(() => {
        AOS.init({
            disable: false,
            once: true,
        });
    }, []);
    return (
        <div className="dream-job">
            <img
                data-aos="flip-right"
                data-aos-offset="150"
                data-aos-duration="1000"
                src="/images/Frame 625771.png" alt="" className="dream-job-img"/>
            <img
                data-aos="flip-right"
                data-aos-offset="150"
                data-aos-duration="1000"
                data-aos-delay="200"
                src="/images/Frame-cut-mobile.png" alt="" className="dream-job-img-cut"/>
            <img
                data-aos="fade-up"
                data-aos-offset="150"
                data-aos-duration="1000"
                data-aos-delay="200"
                src="/images/Frame 625854.png" alt="" className="dream-job-heart"/>
            <div
                data-aos="fade-down"
                data-aos-offset="150"
                data-aos-duration="1000"
                data-aos-delay="200"
                className="dream-job-title">Developer/Media Buyer?
                <span className="text-text_accent"> Get your dream job!</span>
            </div>
            <div data-aos="zoom-in"
                 data-aos-offset="150"
                 data-aos-duration="1000"
                 data-aos-delay="600">
                <ScrollButton title={"Write us"} className="contacts"/></div>
        </div>
    );
};

export default DreamJob;