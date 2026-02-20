import { useEffect, useState } from 'react'
import './App.css'
import Watch from './components/Watch/Watch'
import Header from './components/Header/Header'
import Bottles from './components/Bottles/Bottles'

function App() {
  
  const [watches, setWatches] = useState([])

  useEffect(() => {
    fetch('watches.json')
    .then(res=> res.json())
    .then (data => setWatches(data))
  },[])

  return (
    <>
      <h1>es6</h1>
      {
        watches.map (watch => <Watch key={watch.id} watch = {watch}></Watch>)
      }
      <hr />

      <Header></Header>
      <Bottles></Bottles>

    </>
  )
}

export default App
