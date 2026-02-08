import { useState } from "react";
import classes from "./FirstPage.module.scss";
import { baseUrl } from "../../helpers/utils";

const FirstPage = ({ onYesClick, onNoClick, isNoClicked }) => {
  const [moveCount, setMoveCount] = useState(0); // Счётчик перемещений
  const [canClick, setCanClick] = useState(false); // Когда можно нажать на кнопку
  const [moveDirection, setMoveDirection] = useState(""); // Направление для анимации

  const handleNoMouseEnter = () => {
    if (moveCount < 4) {
      const direction = getRandomDirection();
      setMoveDirection(direction);
      setMoveCount(moveCount + 1);
    }

    if (moveCount === 4) {
      setCanClick(true); // Разрешаем клик после 4-го наведения
    }
  };

  // Функция для получения случайного направления
  const getRandomDirection = () => {
    const directions = ["right", "down", "left", "up"];
    return directions[moveCount]; // В зависимости от moveCount, даём направление
  };

  const handleNoClick = () => {
    if (canClick) {
      onNoClick();
    }
  };

  return (
    <div className="page">
      <div
        className={classes.content}
        data-aos="fade-in"
        data-aos-transition="1000"
      >
        <h1>&nbsp;Моему бубунчику&nbsp;</h1>
        <img
          src={`${baseUrl}images/main.png`}
          alt="image"
        />
        <p>Будешь моим Валентином?</p>
        <div className={classes.buttons}>
          <button
            id="yes"
            className={classes.yes}
            onClick={onYesClick}
          >
            Да
          </button>
          {!isNoClicked && (
            <button
              id="no"
              className={`${classes.no} ${moveDirection ? classes[moveDirection] : ""}`}
              onMouseEnter={handleNoMouseEnter}
              onClick={handleNoClick}
            >
              Нет
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FirstPage;
