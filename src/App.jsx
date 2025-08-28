import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [data,setdata] = useState([])

  function fetchData() {
    fetch('http://localhost:3000/products')
      .then((response) => response.json())
      .then((data) => setdata(data))
      .catch((error) => console.error(error));
  }
  fetchData();

  return (
    <>
      <h1>Products</h1>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)'}}>
        {
          data.map((el) => 
            <div key={el.id} style={{border: '1px solid #ccc', padding: '16px'}}>
              <img src={el.image} alt={el.title} style={{width: '50%'}} />
              <h2>{el.title}</h2>
              {/* <p>{el.description}</p> */}
              <p>Price: ${el.price}</p>
              
            </div>
          )
        }
      </div>
    </>
  )
}

export default App
