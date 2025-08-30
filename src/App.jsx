import { useEffect, useState } from 'react'
import './App.css'
/*
Notes:- 
In-line styling is prioritized over imported css file
state is not persistent across browser reload, it gets to default state when re-loaded.
My-effect is mounted twice in development mode, not in the strict mode, can go to main.jsx and remove strictmode
wrapper.
*/
const Card = ({title}) => {

  const [count,setCount] = useState(0);

  const [hasLiked, setHasLiked] = useState(false);

  useEffect(() =>{
    console.log(`${title} has been liked: ${hasLiked}`);/*These are back-ticks, not quotes*/
  },[hasLiked]);
  /*Hooks, they are special types of functions that lets you tap into different react features eg: states, callback
   used to handle state and re-render the 
  component once changed; most hooks in react start with the term 'use'
  changing states only re-renders that component rather than the whole thing
  state is different from props. The second paramter in the useEffect is the dependency array.
  */
  return ( 
    <div className='Card' onClick={() => setCount(count+1)}>
      <h2>
        {title} 
        <br/> 
        {/*This is an example of conditional Rendering*/}
        {count || null}
      </h2>
      <button onClick={() => setHasLiked(!hasLiked)}>
        { hasLiked? '❤️' : '🤍'}
      </button>
    </div>
  )
}
const App = () => {
  return (
   <div className='card-container'>
      <Card title="Wednesday" />
      <Card title="Avengers"/>
      <Card title="Smurfs"/>
   </div>
  )
}

export default App
