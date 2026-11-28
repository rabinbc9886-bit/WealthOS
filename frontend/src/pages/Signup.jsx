// ==========================================
// Signup Page
// ==========================================

import { useState } from "react";
import { signup } from "../services/authService";
import AppPhoneInput from "../components/PhoneInput/PhoneInput";
import CountrySelect from "../components/CountrySelect/CountrySelect";

function Signup() {

    // ==========================================
    // Form States
    // ==========================================

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [dateOfBirth, setDateOfBirth] = useState("");
    const [gender, setGender] = useState("");
   const [country, setCountry] = useState("KR");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    
 // ====================================
// Signup
// ==========================================

async function handleSignup(e) {

    e.preventDefault();

    if (password !== confirmPassword) {

        alert("Passwords do not match.");

        return;

    }

    try {

        await signup({

            firstName,

            lastName,

            dateOfBirth,

            gender,

            country,

            phoneNumber,

            email,

            password

        });

        alert("Account Created Successfully.");

    }

    catch (error) {

        alert(error.message);

    }

}   

    // ==========================================
    // UI
    // ==========================================

    return (

        <main className="signup-page">

            <h1>Create Account</h1>

            <form onSubmit={handleSignup}>

                <input
                    type="text"
                    placeholder="First Name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Last Name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                />

                <input
                    type="date"
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    required
                />

                <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    required
                >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Prefer not to say">
                        Prefer not to say
                    </option>
                </select>


                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                  
                  
                   <CountrySelect

                    value={country}

                    onChange={setCountry}

                />


                  <AppPhoneInput
                    value={phoneNumber}
                    onChange={setPhoneNumber}
                    country={country}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                />
                


                <button type="submit">

                    Create Account

                </button>

            </form>

        </main>

    );

}

export default Signup;