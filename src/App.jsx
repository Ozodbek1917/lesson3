
import './App.css'

function App() {

  let ism = prompt(`Ismingizni kriting!`)

  let data = new Date()

  let num = Math.floor(Math.random() * 100)

  return (
    <>

      <div className='box'>
        <h4>Hello my name is: <span>{ism}</span></h4>
        <h4>This is the day: <span>{data.getDate()}.{data.getMonth()}.{data.getFullYear()}</span></h4>
        <h4>A random number from 0 to 100:</h4>
        <h1>{num}</h1>
      </div>

    </>
  )
}

export default App
