import { FiSearch } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const SearchBox = () => {
  const navigate = useNavigate();

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const val = e.currentTarget.value.trim();
      if (val) {
        navigate(`/search?q=${encodeURIComponent(val)}`);
      }
    }
  };

  return (
    <div className="_searchbox">
      <FiSearch
        className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-400"
        size={24}
      />
      <input
        type="text"
        placeholder="Search for products (Press Enter)"
        className="outline-none w-full text-[14px]"
        onKeyDown={handleKeyDown}
      />
    </div>
  );
};

export default SearchBox;
