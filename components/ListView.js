export default function ListView({ items }) {
  if (!items.length) return <p className="text-gray-400">No numbers added</p>;

  const max = Math.max(...items);
  const min = Math.min(...items);

  return (
    <ul className="mt-4 space-y-2">
      {items.map((num, idx) => (
        <li
          key={idx}
          className={`px-4 py-2 rounded ${
            num === max ? 'bg-green-700' : num === min ? 'bg-red-700' : 'bg-gray-800'
          }`}
        >
          {num}
        </li>
      ))}
    </ul>
  );
}
