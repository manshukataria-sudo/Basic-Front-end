export default function SearchBar({ setInput }) {
  return (
    <div className="search-container">
      <i className="fa-solid fa-magnifying-glass"></i>
      <input
        type="text"
        placeholder="Search for a product..."
        onInput={(e) => {
          setInput(e.target.value.toLowerCase().trim());
        }}
      />
    </div>
  );
}
