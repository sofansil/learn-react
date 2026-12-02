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

    // setNum((prevNum) => {
    //   const newNum = prevNum - 1;
    //   if (newNum < 0) {
    //     return 0;
    //   }
    //   return newNum;
    // });
    // console.log("🚀 ~ num:", num);
  };

  // useEffect: state의 변경이 일어마면 실행할 로직의 정의
  useEffect(() => {
    console.log(`🚀 ~ num changed: ${num}`);
  }, [num]);

  // view
  return (
    <div style={{ textAlign: "center" }}>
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
