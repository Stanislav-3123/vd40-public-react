import Arrow from "../icons/Arrow.tsx";
import {useEffect, useState} from "react";

const FloatingButton = () => {
    const [isAtBottom, setIsAtBottom] = useState(false);

    const handleScroll = () => {
        const scrollPosition = window.innerHeight + window.scrollY;
        const documentHeight = document.documentElement.offsetHeight;
        if (documentHeight - scrollPosition >= 520) {
            setIsAtBottom(true);
        } else {
            setIsAtBottom(false);
        }
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);
    const [isVisible, setIsVisible] = useState(false);
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 3000);
        return () => {
            clearTimeout(timer);
        };
    }, []);

    const handleClick = () => {
        setTimeout(() => {
            setIsVisible(false);
        }, 1000);
        setTimeout(() => {
            setIsVisible(true);
        }, 10000);
    };

    return (
        <div className={isAtBottom ? "flex" : "hidden"} onClick={handleClick}>
            <div onClick={() => window.scrollTo({top: 1111110, behavior: 'smooth'})}
                className={isVisible ? "animate-rotate-y animate-once animate-duration-1000 animate-ease-linear animate-normal  sm:hidden fixed bottom-[16px] z-30 right-[16px] rounded-[200px] "
                    : "hidden"}>
                <div
                    className="w-[197px] h-[76px] p-3.5 bg-[#020a2a] rounded-[200px] shadow flex-col justify-start items-start gap-2.5 inline-flex">
                    <div
                        className="text-back text-base font-bold  uppercase self-stretch h-12 px-8 bg-white rounded-[30px] justify-center items-center gap-2.5 inline-flex">
                        Contacts
                        <Arrow/>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FloatingButton;