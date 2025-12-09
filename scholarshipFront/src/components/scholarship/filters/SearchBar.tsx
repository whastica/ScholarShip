import React from "react";
import { Search } from "lucide-react";
import { Input } from "../../common/Input";
import { Button } from "../../common/Button";

interface Props {
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  onSearch: () => void;
}

const SearchBar: React.FC<Props> = ({ searchQuery, setSearchQuery, onSearch }) => {
  return (
    <div className="flex-1 flex gap-2">
      <Input
        placeholder="Search scholarships..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
        fullWidth
      />
      <Button onClick={onSearch}>
        <Search size={20} />
      </Button>
    </div>
  );
};

export default SearchBar;
