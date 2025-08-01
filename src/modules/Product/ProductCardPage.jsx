import logo from './logo.svg';
import '../../theme/scss/Product.css';
import {useEffect, useState} from 'react';
import { Card } from './Card'
import CardDetails from './CardDetails';

function App() {

  const [proizvolnoe, setProizvolnoe] = useState(true);

  // const test = 'asadasdadas'

  const [test, setTest] = useState(0);

  // useEffect(() => {
  //   console.log('Правки', test);
  // })
  const [selected, setSelected] = useState();
  const results = [
    {
      path: 'img1.jpg',
      name: 'Квартира',
      description: 'asd3234234',
      price: 11.222,
    },
    {
      path: 'img2.jpg',
      name: 'Квартира',
      description: 'asd2343432234',
      price: 22.222,
    },
    {
      path: 'img33.jpg',
      name: 'Квартира',
      description: 'asd2343432234',
      price: 44.456,
    },

    {
      path: 'img3.jpg',
      name: 'Квартира',
      description: 'asd2343432234',
      price: 77.456,
    },
    

  ]

  return (
    
    // <div className="App">
    //   <header className="App-header">
    //     {proizvolnoe ? 'Кнопка включена': 'Кнопка выключена'}
    //     <div onClick={() => {setProizvolnoe(!proizvolnoe)}}>Кликни сюда</div>
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>

        
    //     {
    //       proizvolnoe ? (
    //                 <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //       ) : null
    //     }

    //   </header>

  
    // </div>
    
    <div>
      {/* <button onClick={() => setTest(32423)}> Кнопка </button> */}
<div className='card-container'>
  {
    results.map(item => 
      <Card 
        item={item} 
        setSelected={setSelected}
      />
    )
  }
</div>


  <div>
{selected ? <CardDetails item={selected} setSelected={setSelected} /> : null}

  </div>
    </div>
    
  );
}

export default App;
