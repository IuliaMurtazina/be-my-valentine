import { useEffect, useState } from "react";
import FirstPage from "./pages/FirstPage/FirstPage";
import SecondPage from "./pages/SecondPage/SecondPage";
import FinalPage from "./pages/FinalPage/FinalPage";
import "aos/dist/aos.css";

function App() {
  const [showSecondPage, setShowSecondPage] = useState(false);
  const [showFinalPage, setShowFinalPage] = useState(false);
  const [isNoClicked, setIsNoClicked] = useState(false);

  const handleNoClick = () => {
    setShowSecondPage(true);
    setIsNoClicked(true);
  };

  const handleYesClick = () => {
    setShowFinalPage(true);
  };

  const handleBackClick = () => {
    setShowSecondPage(false);
  };

  useEffect(() => {
    import("aos").then((AOS) => {
      AOS.init({
        once: true,
        duration: 1000,
        easing: "ease-in-out",
      });
    });
  }, []);
  

  return (
    <>
      {!showSecondPage && !showFinalPage && (
        <FirstPage
          isNoClicked={isNoClicked}
          onNoClick={handleNoClick}
          onYesClick={handleYesClick}
        />
      )}
      {showSecondPage && <SecondPage onBackClick={handleBackClick} />}
      {showFinalPage && <FinalPage isNoClicked={isNoClicked} />}
    </>
  );
}

export default App;
