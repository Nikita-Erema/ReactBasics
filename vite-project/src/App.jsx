import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { UserProfile } from './components/UserProfile/userprofile'
import { UserProfileCC } from './components/UserProfile/UserProfileCC/UserProfileCC.jsx'
import { RestractArea } from './components/UserProfile/RestractArea/RestractArea.jsx'
import { ShoppingList } from './components/UserProfile/ShoppingList/ShoppingList.jsx'


const data = {
    name: 'nikita',
    status: 'frontend developer',
    photo: '/rock.jpg',
    isVariable: true
}

const products = ['meat', 'fruits', 'egg', 'bread', 'vine'];

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <RestractArea alowed={true}>
      <UserProfile data={data}/>
      <ShoppingList list={products}/>
    </RestractArea>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
