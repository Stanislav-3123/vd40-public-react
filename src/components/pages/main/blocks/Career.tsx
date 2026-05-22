import {useEffect} from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';

const Career = () => {
    useEffect(() => {
        AOS.init({
            disable: false,
            once: true,
        });
    }, []);
    return (
        <div className="career">
            <div
                data-aos="flip-up"
                data-aos-offset="150"
                data-aos-duration="1000"
                className="career_title">Career<span className="text-text_accent"> With us</span></div>
            <div className="career_slider_container">
                <div className="career_slider">
                    <div
                        data-aos="flip-up"
                        data-aos-offset="150"
                        data-aos-duration="1000"
                        data-aos-delay="200"
                        className="career_slider_block">
                        <div className="z-10">Join us and become part of a team where we provide everything
                            you need to successfully test new niches, generate traffic and maximize income.
                        </div>
                        <img src="/images/Frame 625855.png" alt="" className="career-img-x"/>
                    </div>
                    <div
                        data-aos="flip-up"
                        data-aos-offset="150"
                        data-aos-duration="1000"
                        data-aos-delay="200"
                        className="career_slider_block">
                        <div className="z-10">We share proven strategies, establish profitable relationships
                            with advertisers, and automate routines so you can focus on growth and earnings. In our
                            team,
                            every employee grows, develops and achieves financial success. Join us and create your own
                            path
                            to success!
                        </div>
                        <img src="/images/Frame 625856.png" alt="" className="career-img-a"/>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Career;