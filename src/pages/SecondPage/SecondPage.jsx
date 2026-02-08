import { baseUrl } from "../../helpers/utils";
import classes from "./SecondPage.module.scss";

const SecondPageNo = ({ onBackClick }) => {
  return (
    <div className="page">
      <div
        className={classes.content}
        data-aos="fade-in"
        data-aos-transition="1000"
      >
        <h1>Ты по-моему перепутал</h1>

        <img src={`${baseUrl}images/second.jpg`} />

        <button onClick={onBackClick}>Выйти и зайти нормально</button>
      </div>
      <div className="rain-container">
        <img
          className="emoji-rain"
          src={`${baseUrl}images/1f620.png`}
        />
        <img
          className="emoji-rain"
          src={`${baseUrl}images/1f644.png`}
        />
        <img
          className="emoji-rain"
          src={`${baseUrl}images/1f620.png`}
        />
        <img
          className="emoji-rain"
          src={`${baseUrl}images/1f644.png`}
        />
        <img
          className="emoji-rain"
          src={`${baseUrl}images/1f620.png`}
        />
        <img
          className="emoji-rain"
          src={`${baseUrl}images/1f620.png`}
        />
        <img
          className="emoji-rain"
          src={`${baseUrl}images/1f644.png`}
        />
        <img
          className="emoji-rain"
          src={`${baseUrl}images/1f620.png`}
        />
        <img
          className="emoji-rain"
          src={`${baseUrl}images/1f644.png`}
        />
        <img
          className="emoji-rain"
          src={`${baseUrl}images/1f620.png`}
        />
      </div>
    </div>
  );
};

export default SecondPageNo;
