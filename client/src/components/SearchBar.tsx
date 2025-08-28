import { useState, useEffect } from 'react';
import { Search, X, Star } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Movie } from '@/types/movie';
import { Link } from 'react-router-dom';

interface SearchBarProps {
  isOpen: boolean;
  onClose: () => void;
  onSearch: (query: string) => void;
  currentQuery: string;
  searchResults: Movie[];
}

const SearchBar = ({ isOpen, onClose, onSearch, currentQuery, searchResults }: SearchBarProps) => {
  const [query, setQuery] = useState(currentQuery);

  // Update internal query when currentQuery changes
  useEffect(() => {
    setQuery(currentQuery);
  }, [currentQuery]);

  // Real-time search as user types with debounce
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onSearch(query);
    }, 200);

    return () => clearTimeout(timeoutId);
  }, [query, onSearch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  const handleClear = () => {
    setQuery('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center pt-20">
      <div className="bg-background w-full max-w-4xl mx-4 rounded-lg shadow-lg animate-fade-in max-h-[80vh] overflow-hidden">
        <form onSubmit={handleSubmit} className="p-6 border-b">
          <div className="flex items-center gap-2 mb-4">
            <Search className="h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search movies by title, genre, or category..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 text-lg"
              autoFocus
            />
            <Button type="button" variant="ghost" size="sm" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>
          
          <div className="flex gap-2">
            <Button type="submit" className="flex-1">
              Search
            </Button>
            {query && (
              <Button type="button" variant="outline" onClick={handleClear}>
                Clear
              </Button>
            )}
          </div>
        </form>
        
        {/* Search Results */}
        {query && (
          <div className="p-4 max-h-96 overflow-y-auto">
            {searchResults.length > 0 ? (
              <div className="space-y-3">
                {searchResults.map((movie) => (
                  <Link 
                    key={movie.id} 
                    to={`/movie/${movie.id}`}
                    onClick={onClose}
                    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      className="w-16 h-24 object-cover rounded"
                      loading="lazy"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground line-clamp-1">{movie.title}</h3>
                      <p className="text-sm text-muted-foreground capitalize">{movie.category}</p>
                      <p className="text-xs text-muted-foreground">{movie.releaseDate}</p>
                      <div className="flex items-center space-x-1 mt-1">
                        <Star size={12} className="text-secondary fill-current" />
                        <span className="text-xs text-muted-foreground">{movie.rating}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No movies found for "{query}"</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;