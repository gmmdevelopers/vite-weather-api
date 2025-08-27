import { Search } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useState, type FC } from "react";

interface SearchFormProps {
  loading: boolean;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>, city: string) => void;
}

const SearchForm: FC<SearchFormProps> = ({ handleSubmit, loading }) => {
  const [city, setCity] = useState("");

  return (
    <form onSubmit={(e) => handleSubmit(e, city)} className="space-y-4">
      <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
        <div className="relative w-full max-w-2xl flex-grow">
          <Search className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 transform text-blue-500" />
          <Input
            type="text"
            placeholder="Ej: Santiago, Concepción, Antofagasta..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="text-md rounded-xl border-gray-300 py-5 pl-10 focus-visible:ring-blue-500"
          />
        </div>
        <Button
          type="submit"
          disabled={loading || !city.trim()}
          className="text-md w-full rounded-xl bg-blue-600 px-6 py-5 font-semibold hover:bg-blue-700 md:w-auto"
        >
          {loading ? (
            <>
              <div className="mr-2 h-5 w-5 animate-spin rounded-full border-b-2 border-white"></div>
              Buscando...
            </>
          ) : (
            <>
              <Search className="mr-2 h-5 w-5" />
              Buscar
            </>
          )}
        </Button>
      </div>
    </form>
  );
};
export default SearchForm;
