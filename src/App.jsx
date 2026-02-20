import { useEffect, useState } from 'react'
import './App.css'
import Watch from './components/Watch/Watch'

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
    </>
  )
}

export default App
