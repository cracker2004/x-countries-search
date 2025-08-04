import React from "react";

const CountryCard = ({ name, flag }) => {
  return (
    <div className="countryCard">
      <img
        src={flag}
        alt={`Flag of ${name}`} // Changed to include meaningful alt text
        className="flag-img"
      />
      <h2>{name}</h2>
    </div>
  );
};

export default CountryCard;
