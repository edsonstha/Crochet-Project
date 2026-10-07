import { Routes, Route } from 'react-router-dom';
import {Home} from'./component/Home';
import { About } from './Page/About';
import { Social } from './Page/Social';
import './App.css'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/About' element={<About/>}/>
        <Route path='/Social' element={<Social/>}/>zz
      </Routes>
    </>
  )
}

export default App;
