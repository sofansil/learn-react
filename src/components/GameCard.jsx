import React from "react";

const username = "Yunseul";
const classData = ["game-card"];

/**
 * 코드 컨벤션
 * my data
 * - camelCase: myData
 * - snake_case: my_data (html)
 * - PascalCase: MyData (component)
 */

const GameCard = () => {
  return (
    <div className={classData}>
      <h2>{username}</h2>
      <p>Lv.100</p>
      <p>🏆🏆챌린저🏆🏆</p>
    </div>
  );
};

export default GameCard;
