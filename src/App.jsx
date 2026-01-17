import { useState } from 'react';

function App() {
  const [num , setNum] = useState(0);
  const [fact , setFact] = useState(1);

  const computeFact = () => {
    let n = num;
    let prod = 1;
    for(let i=1; i<=n ; i++){
      prod *= i;
    }

    setFact(prod);

  };
  

  return (
    <div>

      <h2>Factorial of a Number</h2>
      <input type="number" value={num} placeholder="Enter a number" onChange={(e)=>setNum(Number(e.target.value))}></input>
      <button onClick={computeFact}>Compute Factorial</button>
      <p>Factorial : {fact}</p>
      
    </div>
    
  );
}

export default App
