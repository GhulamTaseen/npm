import logo from './logo.svg';
import './App.css';
import{ useEffect, useRef, useState} from 'react'

function App() {
  const [count, setCount] = useState(0)
  const inputRef = useRef()

  const handleClick = () => {
 setCount(count + 2)

 mehewhhsbf
 inputRef.current = count ;
  }
   
   
console.log(inputRef.current)

 
  return (
    <div className="App">
<button onClick={handleClick}>+</button>
      <h1>cont : {count}</h1>
      <h1>ref : {inputRef.current}</h1>
    
    </div>
  );
}




export default App;
ew8t489tenverterhgire54htp
