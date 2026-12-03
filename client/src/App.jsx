import { useState } from 'react';
import './App.css';

function Greetings({ name }) {
  return <p>Hello, {name}!</p>
}

function App() {
  const [count, setCount] = useState(0)
  return (
    <>
      <h1>DevFlow AI</h1>
      <Greetings name="Piyush" />
      <Greetings name="Bruce" />
      <button onClick={() => setCount(prevCount => prevCount + 1)}>
        Click me!
      </button>
      <button onClick={() => setCount(0)}>
        Reset
      </button>
      <p>Clicked {count} times</p>
    </>
  )
}

export default App
