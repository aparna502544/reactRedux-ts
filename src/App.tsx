
import { useAppDispatch, useAppSelector } from "./app/hooks"
import { decrement, increment, reset } from "./features/counter/counterSlice";


const App = () => {
  const count = useAppSelector(
    (state)=> state.counter.value
  );

  //access dispatch fun
  const dispatch = useAppDispatch()
  return (
    <div>
      <h1>REDUX: TOOLKIT COUNTER</h1>
      <h2>count:{count}</h2>

      <button onClick={()=> dispatch(increment())}>Incremnt</button>
      <button onClick={()=>dispatch(decrement())}>Decrement</button>
      <button onClick={()=>dispatch(reset())}>Reset</button>
    </div>
  )
}

export default App