export default function Filters({ search, setsearch }) {
  return (
    <input
      placeholder="search products..."
      value={search}
      onChange={(e) => setsearch(e.target.value)}
    />
  );
}




