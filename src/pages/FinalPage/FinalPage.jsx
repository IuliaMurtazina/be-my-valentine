import { baseUrl } from "../../helpers/utils";
import classes from "./FinalPage.module.scss";

const FinalPage = ({ isNoClicked }) => {
  return (
    <div className="page">
      <div
        className={classes.content}
        data-aos="fade-in"
        data-aos-transition="1000"
      >
        <div
          className={`${classes.title} ${isNoClicked ? classes.no : classes.yes}`}
        >
          <h1>{isNoClicked ? "Ну наконец-то" : "Ура!"}</h1>
          <h2>{isNoClicked ? "Так бы сразу.." : "Я тебя люблю!!"}</h2>
        </div>
        <div
          className={`${classes.photos} ${isNoClicked ? classes.no : classes.yes}`}
        >
          <img src={`${baseUrl}images/${isNoClicked ? "no" : "yes"}-1.jpg`} />
          <img src={`${baseUrl}images/${isNoClicked ? "no" : "yes"}-2.jpg`} />
        </div>
      </div>

      <div className="rain-container">
        {/* Первый ряд */}
        <img
          className="emoji-rain"
          src={`${baseUrl}images/1f90d.png`}
        />
        <img
          className="emoji-rain"
          src={`${baseUrl}images/1f5a4.png`}
        />
        <img
          className="emoji-rain"
          src={`${baseUrl}images/1f90d.png`}
        />
        <img
          className="emoji-rain"
          src={`${baseUrl}images/1f5a4.png`}
        />
        <img
          className="emoji-rain"
          src={`${baseUrl}images/1f90d.png`}
        />

        {/* Второй ряд */}
        <img
          className="emoji-rain"
          src={`${baseUrl}images/1f5a4.png`}
        />
        <img
          className="emoji-rain"
          src={`${baseUrl}images/1f90d.png`}
        />
        <img
          className="emoji-rain"
          src={`${baseUrl}images/1f5a4.png`}
        />
        <img
          className="emoji-rain"
          src={`${baseUrl}images/1f90d.png`}
        />
        <img
          className="emoji-rain"
          src={`${baseUrl}images/1f5a4.png`}
        />
      </div>
    </div>
  );
};

export default FinalPage;
