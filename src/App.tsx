import MainWrapper from "./components/wrappers/MainWrapper.tsx";
import Header from "./components/layout/Header.tsx";
import MainPage from "./components/pages/main/MainPage.tsx";
import FloatingButton from "./components/buttons/FloatingButton.tsx";

function App() {

    return (
        <MainWrapper>
            <FloatingButton/>
            <Header/>
            <MainPage/>
        </MainWrapper>
    )
}

export default App
