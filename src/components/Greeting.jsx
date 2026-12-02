import React from "react";

const userInput = window.prompt("당신의 이름은?");

if (!userInput) {
  // 사용자가 입력하지 않은 경우
  alert("이름을 입력하지 않으셨습니다.");
}

const Greeting = () => {
  return (
    <div className="greeting">
      <div>
        {userInput
          ? `${userInput}님, 반갑습니다!`
          : "이름을 입력하지 않으셨습니다."}
      </div>
      <div>안녕하세요. 환영합니다.🫰🫰🫰</div>
    </div>
  );
};

export default Greeting;
