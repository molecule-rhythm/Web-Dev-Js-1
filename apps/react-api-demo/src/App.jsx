import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Posts from './components/Posts.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (

    <div className="App">
      <Posts />
      </div>
     
 
  )
}

export default App
