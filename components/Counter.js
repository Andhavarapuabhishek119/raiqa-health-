import { useState } from 'react'

export default function Counter({ onAdd }) {
  const [count, setCount] = useState(0)

  return (
    <div className="flex items-center gap-4">
      <button onClick={() => setCount(count > 0 ? count - 1 : 0)} className="bg-gray-700 px-4 py-2 rounded">-</button>
      <span className="text-xl">{count}</span>
      <button onClick={() => setCount(count + 1)} className="bg-gray-700 px-4 py-2 rounded">+</button>
      <button onClick={() => { onAdd(count); setCount(0); }} className="bg-green-500 px-4 py-2 rounded">Add</button>
    </div>
  )
}
