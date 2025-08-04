import React, { useEffect, useState } from "react";
import CountryCard from "../components/CountryCard";

const Countries = () => {
  const [countries, setCountries] = useState([]); // Fixed typo in function name
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(
          "https://countries-search-data-prod-812920491762.asia-south1.run.app/countries"
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setCountries(data);
      } catch (err) {
        console.error("Error fetching data: " + err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCountries();
  }, []);

  const filterData = (searchTerm) => {
    const data = countries.filter((country) =>
      country.common.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCountries(data);
  };

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search for countries..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            filterData(e.target.value);
          }}
        />
      </div>
      <div className="container">
        {searchTerm.length === 0 ? (countries.map((country, idx) => (
          <CountryCard
            key={country.common || idx} // Prefer using abbr as key if available
            name={country.common}
            flag={country.png}
          />
        ))) : (
          filteredCountries.map((country, idx) => (
            <CountryCard
              key={country.common || idx}
              name={country.common}
              flag={country.png}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Countries;
