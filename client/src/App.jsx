import { useState, useEffect, useRef } from 'react'
// import './App.css'
import axios from "axios";
import './index.css'

function App() {
  const [count, setCount] = useState()

  const [array, setArray] = useState([]);

  const fetchAPI = async () => {
    const response = await axios.get("http://localhost:8080/api");
    setArray(response.data.fruits);
    console.log(response.data.fruits);
  };

  useEffect(() => {
    fetchAPI();
  }, []);
  
  const test = Math.floor(10/3);

  const randomNumber = Math.floor(Math.random() * 100) + 1;

  const number_1 = 15;
  const divisor_1 = 2;

  const [numbers, setNumbers] = useState({
      number1: "",
      number2: getRndInteger(2, 20),
      number3: getRndInteger(3, 30),
      number4: getRndInteger(4, 40),
      number5: getRndInteger(5, 50),
      number6: getRndInteger(6, 60),
      number7: getRndInteger(7, 70),
      number8: getRndInteger(8, 80),
      number9: getRndInteger(9, 90),
      number10: getRndInteger(10, 100)
    });

  const [inputNumber, setInputNumber] = useState({
      number1: "",
      number2: "",
      number3: "",
      number4: "",
      number5: "",
      number6: "",
      number7: "",
      number8: "",
      number9: "",
      number10: ""
    });

    const [inputDivisor, setInputDivisor] = useState({
      divisor1: "",
      divisor2: "",
      divisor3: "",
      divisor4: "",
      divisor5: "",
      divisor6: "",
      divisor7: "",
      divisor8: "",
      divisor9: "",
      divisor10: ""
    });

console.log("Number 2 ist: " + inputNumber.number2 + ", Number 3 ist: " + inputNumber.number3);

  function handleClick(e) {
    setInputNumber((currentState) => {
      return {
        ...currentState,
        [e.target.name]: e.target.value
      }
    })
  }

  function handleClickDivisor(e) {
    setInputDivisor((currentState) => {
      return {
        ...currentState,
        [e.target.name]: e.target.value
      }
    })
  }

  const [colorBack, setColorBack] = useState("red")


  function getRndInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1) ) + min;
}

  function showLine(nummmer, divisor, numberName, numberDivisor) {
    return <tr class="flex w-full mb-6">
                  <td class="p-2 w-1/6 m-2 text-center">{nummmer}</td>
                  <td class="p-2 w-1/6 m-2 text-center">:</td>
                  <td class="p-2 w-1/6 m-2 text-center">{divisor}</td>
                  <td class="p-2 w-1/6 m-2 text-center">=</td>
                  <td class="p-2 w-1/6 rounded-sm m-2 text-center content-center" style={{backgroundColor: Math.floor(nummmer/divisor) == inputNumber[numberName] ? "green" : "red"}}>
                     <input type="text"  value={inputNumber.numberName}
                        onInput={handleClick}
                        name={numberName}
                     />
                  </td>
                  <td class="p-2 w-1/6 rounded-sm m-2 text-center content-center" style={{backgroundColor: nummmer % divisor == inputDivisor[numberDivisor] ? "green" : "red"}}>
                     <input type="text" value={inputDivisor.numberDivisor}
                      onInput={handleClickDivisor}
                      name={numberDivisor}
                    />
                  </td>
                </tr>
  }

  return (
    <>
    
      <div className="text-5x1 bg-mint-500 flex justify-center">
        
        {/*<a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
        */}
      </div>
      <h1 class="mb-4 text-4xl font-bold tracking-tight text-heading md:text-5xl lg:text-6xl text-center">Dividieren mit Rest</h1>
      <div className="card bg-green">
        
        {/*
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>

        {array.map((fruit, index) => (
          <div key={index}>
            <p>{index+1+ ". " + fruit}</p>
            </div>
        ))}
        
        */}

        <form onSubmit={e => e.preventDefault()}>
          
          <div className='container bg-green-200'>
            <table class="text-left w-full">
              <thead class="bg-black flex text-white w-full">
                <tr class="flex w-full mb-2">
                  <th class="p-2 w-1/6 text-center">Nummer</th>
                  <th class="p-2 w-1/6 text-center"></th>
                  <th class="p-2 w-1/6 text-center">Divisior</th>
                  <th class="p-2 w-1/6 text-center"></th>
                  <th class="p-2 w-1/6 text-center">Ergebnis</th>
                  <th class="p-2 w-1/6 text-center">Rest</th>
                </tr>
		          </thead>
              <tbody>
                {/*
                <tr>
                  <td>
                    <p>10</p>
                  </td>
                  <td>
                    <p>:</p>
                  </td>
                  <td>
                    <p>3</p>
                  </td>
                  <td>
                    <p>=</p>
                  </td>
                  <td>
                    <p>{Math.floor(10/3)}</p>
                  </td>
                  <td>
                    <p>{10%3}</p>
                  </td>
                </tr>
                <tr>
                  <td>
                    <p>{number_1}</p>
                  </td>
                  <td>
                    <p>:</p>
                  </td>
                  <td>
                    <p>{divisor_1}</p>
                  </td>
                  <td>
                    <p>=</p>
                  </td>
                  <td style={{backgroundColor: Math.floor(number_1/divisor_1) == inputNumber ? "green" : "red"}}>
                     <input type="text"  value={inputNumber}
                        onChange={handleClick}
                        name='divisor1'
                     />
                  </td>
                  <td style={{backgroundColor: number_1 % divisor_1 == inputDivisor ? "green" : "red"}}>
                    <input type="text" value={inputDivisor}
                      onChange={handleClickDivisor}
                      name='rest2'
                    />
                  </td>
                </tr>
                */}
                {showLine(numbers.number2,2, "number2", "divisor2")}
                {showLine(numbers.number3,3, "number3", "divisor3")}
                {showLine(numbers.number4,4, "number4", "divisor4")}
                {showLine(numbers.number5,5, "number5", "divisor5")}
                {showLine(numbers.number6,6, "number6", "divisor6")}
                {showLine(numbers.number7,7, "number7", "divisor7")}
                {showLine(numbers.number8,8, "number8", "divisor8")}
                {showLine(numbers.number9,9, "number9", "divisor9")}
                {showLine(numbers.number10,10, "number10", "divisor10")}
              </tbody>
            </table>

            {/*
                  <p> </p>
                  <p> </p>
                  <p> </p>
                  <p> </p>
            <button style={{backgroundColor: colorBack}}
              onClick={() => {
                  setCount((count) => count + 1)
                  {/*,Math.floor(number_1/divisor_1) == inputNumber && number_1 % divisor_1 == inputDivisor && setColorBack("green")
                  }
            }>
              Hier klicken, um die Ergebnisse zu überprüfen!<br/><br/>
              Anzahl der Versuche {count}
            </button>*/}
          </div>
        </form>

      </div>
      
    </>
  )
}

export default App
