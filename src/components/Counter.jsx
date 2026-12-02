import React, { useEffect, useState } from "react";

const Counter = () => {
  // logic
  // let num = 0;
  const [num, setNum] = useState(0);

  const handleIncrease = () => {
    setNum(num + 1);
    // console.log("🚀 ~ num:", num);
  };

  const handleDecrease = () => {
    setNum(num > 0 ? num - 1 : num);
  };

  // useEffect: state의 변경이 일어마면 실행할 로직의 정의
  useEffect(() => {
    console.log(`🚀 ~ num changed: ${num}`);
  }, [num]);

  // view
  return (
    <div className="Counter" style={{ textAlign: "center" }}>
      <h1> {num} </h1>
      <div className="button-area">
        <button type="button" onClick={handleIncrease}>
          +
        </button>
        <button type="button" onClick={handleDecrease} disabled={num === 0}>
          -
        </button>
      </div>
    </div>
  );
};

export default Counter;
