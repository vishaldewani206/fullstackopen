import { useState } from 'react'


const StatisticLine = ({text,value})=>{
  return(
    <>
      <td>{text}</td>
      <td>{value}</td>
    </>
  )
}

const Statistics = ({good,neutral,bad, average, positive, total}) => {

  if(total == 0){
    return (
      <>
      <h1>statistics</h1>
      <p>No feedback given</p>
      </>
    )
  }

  return (
    <>
      <h1>statistics</h1>
      <table>
        <tbody>
          <tr>
            <StatisticLine text={"good"} value={good} />
          </tr>
          <tr>
            <StatisticLine text={"neutral"} value={neutral} />
          </tr>
          <tr>
            <StatisticLine text={"neutral"} value={neutral} />
          </tr>
          <tr>
            <StatisticLine text={"bad"} value={bad} />
          </tr>
          <tr>
            <StatisticLine text={"all"} value={total} />
          </tr>
          <tr>
            <StatisticLine text={"average"} value={average} />
          </tr>
          <tr>
            <StatisticLine text={"positive"} value={positive} />
          </tr>
        </tbody>
      </table>
    </>
  )
}

const Button = ({onClick, text})=>{
  return <button onClick={onClick}>{text}</button>
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const total = good + neutral + bad
  const average = total === 0 ? 0 : (good - bad) / total
  const positive = total === 0 ? 0 : (good / total) * 100

  return (
    <div>
      <h1>give feedback</h1>
      <Button text={"good"} onClick={()=>setGood(good + 1)} />
      <Button text={"neutral"} onClick={()=>setNeutral(neutral + 1)} />
      <Button text={"bad"} onClick={()=>setBad(bad + 1)} />
      <Statistics total={total} good={good} bad={bad} neutral={neutral} average={average} positive={positive} />
      
    </div>
  )
}

export default App