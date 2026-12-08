import { useSearchParams } from "react-router-dom";

function JobSearch() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read initial state from URL
  const search = searchParams.get("q") || "";
  const location = searchParams.get("location") || "";

  // Update search criteria
  const handleSearch = (value) => {
    const params = new URLSearchParams(searchParams);

    params.set("q", value);
    params.set("page", "0");
  //in React Router, by default setSearchParams performs a navigation that creates a new browser history entry (equivalent to pushState).
    setSearchParams(params);
  };

  // Update location filter
  const handleLocation = (value) => {
    const params = new URLSearchParams(searchParams);

    params.set("location", value);
    params.set("page", "0");

    setSearchParams(params);
  };

  return (
    <div style={{display: 'flex', placeSelf: 'center'}}>
      <input
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Search jobs"
      />

      <select
        value={location}
        onChange={(e) => handleLocation(e.target.value)}
      >
        <option value="">All locations</option>
        <option value="Bengaluru">Bengaluru</option>
        <option value="Pune">Pune</option>
      </select>
    </div>
  );
}

export default JobSearch;
