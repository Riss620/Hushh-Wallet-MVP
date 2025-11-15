export default function Badge({ level }) {
  const colors = {
    Bronze: "bg-orange-400 text-white",
    Silver: "bg-gray-300 text-black",
    Gold: "bg-yellow-400 text-black",
    Platinum: "bg-gray-200 text-black border border-gray-400",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-semibold ${colors[level]}`}
    >
      {level}
    </span>
  );
}
