import {useEffect} from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';

const AffiliateMarketing = () => {
    useEffect(() => {
        AOS.init({
            disable: false,
            once: true,
        });
    }, []);
    return (
        <div className="numbers">
            <img data-aos="fade-right" data-aos-duration="1000" data-aos-offset="200" src="/images/Frame 625768.png" alt="" className="numbers_img"/>
            <div className="numbers-title">Affiliate Marketing</div>
            <div className="numbers-section">
                <div
                    data-aos="flip-up"
                    data-aos-offset="150"
                    data-aos-duration="1000"
                    data-aos-delay="200"
                    className="numbers-container">
                    <div className="numbers-count">3k+</div>
                    <div className="numbers-description">deposits
                        monthly
                    </div>
                </div>
                <div
                    data-aos="flip-up"
                    data-aos-offset="150"
                    data-aos-duration="1000"
                    data-aos-delay="400"
                    className="numbers-container">
                    <div className="numbers-count">50+</div>
                    <div className="numbers-description">countries</div>
                </div>
                <div
                    data-aos="flip-up"
                    data-aos-offset="150"
                    data-aos-duration="1000"
                    data-aos-delay="600"
                    className="numbers-container">
                    <div className="numbers-count">5+</div>
                    <div className="numbers-description">years</div>
                </div>
                <div
                    data-aos="flip-up"
                    data-aos-offset="150"
                    data-aos-duration="1000"
                    data-aos-delay="800"
                    className="numbers-container">
                    <div className="numbers-count">40+</div>
                    <div className="numbers-description">person
                        in the team
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AffiliateMarketing;