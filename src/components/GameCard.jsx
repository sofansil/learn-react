import React from "react";

const GameCard = ({ playerName, level, rank, className, onDuo }) => {
  // logic
  const handleClick = () => {
    onDuo(playerName, rank);
  };
  // const classData = ["game-card"];
  const classData = [`${className} game-card`];

  /**
   * 코드 컨벤션
   * my data
   * - camelCase: myData
   * - snake_case: my_data (html)
   * - PascalCase: MyData (component)
   */

  return (
    // <div className={`${className} game-card`}>
    <div className={classData}>
      <h2>{playerName}</h2>
      <p>Lv.{level}</p>
      <p>{rank} 등급</p>
      <button type="button" onClick={handleClick}>
        듀오 시작
      </button>
    </div>
  );
};

export default GameCard;
