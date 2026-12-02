import GameCard from "./components/GameCard";
import Greeting from "./components/Greeting";
import Counter from "./components/Counter";

function App() {
  const handleDuo = (playerName, rank) => {
    console.log(`${playerName}(${rank}) 자식이 클릭 이벤트를 보냈습니다.`);
  };
  return (
    <div className="App">
      <GameCard playerName="Yunseul" level={100} rank="👑챌린저" className="tier-challenger" onDuo={handleDuo} />
      <GameCard playerName="sofansil" level={90} rank="💎다이아몬드" className="tier-diamond" onDuo={handleDuo} />
      <GameCard playerName="10cm" level={60} rank="🥈실버" className="tier-silver" onDuo={handleDuo}/>
      <Greeting />
      <Counter />
    </div>
  );
}

export default App;
