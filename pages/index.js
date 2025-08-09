import Counter from '../components/Counter';
import ListView from '../components/ListView';

import { useState } from 'react'

export default function Home() {
  const [list, setList] = useState([])
  const [sortAsc, setSortAsc] = useState(true)

  const addNumber = (num) => {
    if (num > 0 && !list.includes(num)) {
      const newList = [...list, num]
      setList(newList)
    }
  }

  const sortList = () => {
    const sorted = [...list].sort((a, b) => sortAsc ? a - b : b - a)
    setList(sorted)
    setSortAsc(!sortAsc)
  }

  const clearList = () => setList([])

  return (
    <main className="min-h-screen p-6 flex flex-col items-center gap-6">
      <h1 className="text-3xl font-bold text-white">Raiqa Health Assignment</h1>
      <Counter onAdd={addNumber} />
      <div className="flex gap-4">
        <button onClick={sortList} className="bg-blue-500 px-4 py-2 rounded">Sort {sortAsc ? '↓' : '↑'}</button>
        <button onClick={clearList} className="bg-red-500 px-4 py-2 rounded">Reset</button>
      </div>
      <ListView items={list} />
    </main>
  )
}
