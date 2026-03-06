import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [aadhaar, setAadhaar] = useState("");
  const [dob, setDob] = useState("");
  const [age, setAge] = useState(null);
  const [eligible, setEligible] = useState(false);

  const navigate = useNavigate(); // ✅ Navigation hook

  // Calculate Age Automatically
  useEffect(() => {
    if (dob) {
      const birthDate = new Date(dob);
      const today = new Date();

      let calculatedAge = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();

      if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthDate.getDate())
      ) {
        calculatedAge--;
      }

      setAge(calculatedAge);
      setEligible(calculatedAge >= 18);
    }
  }, [dob]);

  // Aadhaar Validation
  const handleAadhaarChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 12) {
      setAadhaar(value);
    }
  };

  // ✅ Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (eligible && aadhaar.length === 12) {
      navigate("/register"); // 🚀 Move to next page
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-100 to-amber-200 p-4">

      <div className="w-full max-w-md bg-white/90 rounded-2xl shadow-xl p-8">

        <div className="text-center mb-4">
          <div className="text-4xl"></div>
        </div>

        <h1 className="text-2xl font-bold text-center text-gray-800">
          Smart WebElect
        </h1>
        <p className="text-center text-gray-600 text-sm mb-6">
          Secure Aadhaar Based Online Voting System
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>

          {/* Aadhaar */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Aadhaar Number
            </label>
            <input
              type="text"
              value={aadhaar}
              onChange={handleAadhaarChange}
              maxLength="12"
              placeholder="Enter 12-digit Aadhaar"
              className="w-full mt-1 p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-400 focus:outline-none"
              required
            />
            {aadhaar.length > 0 && aadhaar.length !== 12 && (
              <p className="text-xs text-red-500 mt-1">
                Aadhaar must be exactly 12 digits
              </p>
            )}
          </div>

          {/* DOB */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Date of Birth
            </label>
            <input
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full mt-1 p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-400 focus:outline-none"
              required
            />
          </div>

          {/* Age & Eligibility */}
          {age !== null && (
            <div className="text-sm mt-2">
              <p>
                Age: <span className="font-semibold">{age}</span>
              </p>

              {eligible ? (
                <p className="text-green-600 font-medium mt-1">
                  Eligible to Vote
                </p>
              ) : (
                <p className="text-red-600 font-medium mt-1">
                  You must be 18 or older to vote
                </p>
              )}
            </div>
          )}

          {/* Button */}
          {eligible && (
            <button
              type="submit"
              disabled={aadhaar.length !== 12}
              className={`w-full mt-4 py-3 rounded-full font-semibold text-white transition-all duration-300
              ${
                aadhaar.length === 12
                  ? "bg-gradient-to-r from-orange-400 to-amber-500 hover:scale-105 hover:shadow-lg"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              Next
            </button>
          )}
        </form>

        <p className="text-xs text-center text-gray-500 mt-6">
          Powered by Government Secure Voting Initiative
        </p>
      </div>
    </div>
  );
}
