"use client";
import {
  countDoubles,
  flipCard,
  removeByTotal,
  removeDuplicate,
  sortAsc,
  sortDesc,
} from "@/lib/utils";
import { useState } from "react";

type Domino = [number, number];

const defaultDominoes: Domino[] = [
  [6, 1],
  [4, 3],
  [5, 1],
  [3, 4],
  [1, 2],
  [4, 4],
  [1, 2],
  [5, 3],
];

export default function Home() {
  const [dominoes, setDominoes] = useState<Domino[]>(defaultDominoes);
  const [total, setTotal] = useState<number>(0);

  // Count doubles
  const doubleCount = countDoubles(dominoes);

  function handleSort(mode: string) {
    let sortedDominoes;
    if (mode === "asc") {
      sortedDominoes = sortAsc(dominoes);
      setDominoes(sortedDominoes);
    }
    if (mode === "desc") {
      sortedDominoes = sortDesc(dominoes);
      setDominoes(sortedDominoes);
    }
  }

  function handleFlip() {
    const flippedDominoes = flipCard(dominoes);
    setDominoes(flippedDominoes);
  }

  function handleRemoveDup() {
    const removedDominoes = removeDuplicate(dominoes);
    setDominoes(removedDominoes);
  }

  function handleRemove(total: number) {
    const removedDominoes = removeByTotal(dominoes, total);
    setDominoes(removedDominoes);
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Dominoes</h1>

      {/* Source */}
      <div className="border p-2 mb-2">
        <strong>Source</strong>
        <div>[{dominoes.map((d) => `[${d[0]},${d[1]}]`).join(", ")}]</div>
      </div>

      {/* Double numbers */}
      <div className="border p-2 mb-4">
        <strong>Double Numbers: </strong>
        {doubleCount}
      </div>
      {/* Domino cards */}
      <div className="flex gap-2 flex-wrap">
        {dominoes.map((d, i) => (
          <div key={i} className="border rounded p-2 w-10 text-center shadow">
            <div>{d[0]}</div>
            <hr />
            <div>{d[1]}</div>
          </div>
        ))}
      </div>

      <div className="flex my-4 gap-3">
        <button
          onClick={() => handleSort("asc")}
          className="bg-blue-400 rounded-sm font-bold p-2"
        >
          Sort (ASC)
        </button>
        <button
          onClick={() => handleSort("desc")}
          className="bg-blue-400 rounded-sm font-bold p-2"
        >
          Sort (DESC)
        </button>
        <button
          onClick={() => handleFlip()}
          className="bg-blue-400 rounded-sm font-bold p-2"
        >
          Flip
        </button>
        <button
          onClick={() => handleRemoveDup()}
          className="bg-blue-400 rounded-sm font-bold p-2"
        >
          Remove Dup
        </button>
        <button
          onClick={() => setDominoes(defaultDominoes)}
          className="bg-blue-400 rounded-sm font-bold p-2"
        >
          Reset
        </button>
      </div>

      <div className="mt-4">
        <input
          type="number"
          value={total}
          onChange={(e) => setTotal(Number(e.target.value))}
          placeholder="Enter total number"
          className="border p-2 mr-2 rounded"
        />
        <button
          onClick={() => handleRemove(total)}
          className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600"
        >
          Remove
        </button>
      </div>
    </main>
  );
}
