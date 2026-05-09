import { useState } from "react";

export function App() {

  const [count , setCount] = useState(0)

  
function onClickHandler(){
  setCount(count + 1); 
}

  return (
    <div>
      <button onClick={onClickHandler}>Counter {count}</button>
    </div>
      
  );
}

export default App;
