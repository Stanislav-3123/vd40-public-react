
interface childrenProps {
    children: React.ReactNode
}

const MainWrapper = ({children}: childrenProps) => {
    return (
        <div className="min-h-screen flex flex-col mx-auto items-center w-full sm:w-full lg:max-w-[1920px]">
            {children}
        </div>
    );
};

export default MainWrapper;