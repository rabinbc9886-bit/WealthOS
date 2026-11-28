import countries from "../../data/countries";
import "./CountrySelect.css";

function CountrySelect({ value, onChange }) {
  return (
    <select
      className="country-select"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {countries.map((country) => (
        <option key={country.code} value={country.code}>
          {country.flag} {country.name}
        </option>
      ))}
    </select>
  );
}

export default CountrySelect;