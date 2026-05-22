

type ScrollButtonPropsType = {
    title: string,
    className: string,
}

const ScrollButton = ({title, className}: ScrollButtonPropsType) => {
    return (
        <div
            onClick={() => window.scrollTo({top: 1111110, behavior: 'smooth'})}
            className={className}>
            {title}
        </div>
    );
};

export default ScrollButton;