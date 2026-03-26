import { useState } from "react"

export default function Counter() {
    const [count, setCount] = useState(0);
    const increment = () => setCount(count + 1)
    const decrement = () => setCount(count - 1)
    const reset = () => setCount(0)

    return (
        <div>
            <h1>Contador: {count}</h1>
            <div>
                <button onClick={decrement}>-</button>
                <button onClick={increment}>+</button>
                <button onClick={reset}>Resetar</button>
            </div>
        </div>
    )
}