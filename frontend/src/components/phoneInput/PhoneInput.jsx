import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

function AppPhoneInput({ value, onChange, country }) {
  return (
    <PhoneInput
      defaultCountry={country}
      placeholder="Phone Number"
      value={value}
      onChange={onChange}
      international={false}
    />
  );
}

export default AppPhoneInput;