import SearchIcon from "@mui/icons-material/Search";

const SearchBar = ({ onSearch, placeholder = "Buscar..." }) => {
  const handleChange = (input) => {
    if (onSearch) {
      onSearch(input.target.value);
    }
  };

  return (
    <div className="flex flex-row w-full items-center align-middle gap-3 px-4 py-2 bg-(--color-primary) rounded-(--radius-button) shadow-sm">
      <SearchIcon className="text-(--color-text)" />
      <input
        type="text"
        placeholder={placeholder}
        onChange={handleChange}
        aria-label="Buscar"
        className="bg-transparent outline-none text-(--color-text) placeholder:text-(--color-text) opacity-70 font-family-body text-(length:--font-size-base)"
      />
    </div>
  );
};

export default SearchBar;