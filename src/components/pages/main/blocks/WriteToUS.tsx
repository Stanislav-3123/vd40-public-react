import SocialButton from "../../../buttons/SocialButton.tsx";
import {useEffect} from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';

const WriteToUs = () => {
    useEffect(() => {
        AOS.init({
            disable: false,
            once: true,
        });
    }, []);
    return (
        <div id={"contacts"} className="write-to-us">
            <div
                data-aos="flip-up"
                data-aos-offset="100"
                data-aos-duration="1000"
                className="write-to-us-title"><span className="text-text_accent">Write</span> to us</div>
            <div className="write-to-us-container">
                <div
                    data-aos="flip-up"
                    data-aos-duration="1000"
                    data-aos-offset="-100"
                    data-aos-delay="400"
                    className="write-to-us-block">
                    <div className="write-to-us-title-text write-to-us-block-title">Ceo</div>
                    <div className="flex gap-[6px] bg-back_lite">
                    <SocialButton href={"https://t.me/vitkalashnikov"} icon={"telegram"} className={"icon-block"}/>
                    <SocialButton href={"https://join.skype.com/invite/w2vWYY0ETQdH"} icon={"skype"}
                                  className={"icon-block"}/>
                    </div>
                </div>
                <div
                    data-aos="flip-up"
                    data-aos-duration="1000"
                    data-aos-offset="-100"
                    data-aos-delay="200"
                    className="write-to-us-block">
                    <div className="write-to-us-title-text write-to-us-block-title">Coo</div>
                    <div className="flex gap-[6px] bg-back_lite">
                    <SocialButton href={"https://t.me/AmElena"} icon={"telegram"} className={"icon-block"}/>
                        <SocialButton href={"https://join.skype.com/invite/ErNoMLvmkfer"} icon={"skype"}
                                      className={"icon-block"}/>
                    </div>
                </div>
                <div
                    data-aos="flip-up"
                    data-aos-duration="1000"
                    data-aos-offset="-100"
                    data-aos-delay="600"
                    className="write-to-us-block">
                    <div className="write-to-us-title-text write-to-us-block-title">cbdo</div>
                    <div className="flex gap-[6px] bg-back_lite">
                        <SocialButton href={"https://t.me/Cualquier0"} icon={"telegram"} className={"icon-block"}/>
                        <SocialButton href={"https://join.skype.com/invite/NuljakBw1E7c"} icon={"skype"}
                                      className={"icon-block"}/>
                    </div>
                </div>
                <div
                    data-aos="flip-up"
                    data-aos-duration="1000"
                    data-aos-offset="-100"
                    data-aos-delay="800"
                    className="write-to-us-block">
                    <div className="write-to-us-title-text write-to-us-block-title">hr</div>
                    <SocialButton href={"https://t.me/HR_vd40"} icon={"telegram"} className={"icon-block"}/>
                </div>
            </div>
            <div
                data-aos="flip-down"
                data-aos-duration="1000"
                data-aos-offset="-100"
                data-aos-delay="1000"
                className="write-to-us-footer">
                VD40. All rights registered.
            </div>
        </div>
    );
};

export default WriteToUs;