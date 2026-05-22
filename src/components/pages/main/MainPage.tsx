import MainTitle from './blocks/MainTitle.tsx';
import './main.css'
import AffiliateMarketing from './blocks/AffiliateMarketing.tsx';
import WhyUs from './blocks/WhyUs.tsx';
import DreamJob from './blocks/DreamJob.tsx';
import Career from './blocks/Career.tsx';
import Clients from './blocks/Clients.tsx';
import Products from './blocks/Products.tsx';
import WriteToUs from './blocks/WriteToUS.tsx';

const MainPage = () => {
    return (
        <div className="main">
            <MainTitle/>
            <AffiliateMarketing/>
            <WhyUs/>
            <DreamJob/>
            <Career/>
            <Clients/>
            <Products/>
            <WriteToUs/>
        </div>
    );
};

export default MainPage;