// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Register() {
//   const [form, setForm] = useState({
//     name: "",
//     gender: "",
//     phone: "",
//     address: ""
//   });

//   const [errors, setErrors] = useState({});
//   function Register({ setUser }) {
//   const navigate = useNavigate();


//   // Strict Validation
//   const validate = () => {
//     let newErrors = {};

//     // Name Validation
//     if (!/^[A-Za-z\s]{3,}$/.test(form.name)) {
//       newErrors.name = "Name must contain only letters and minimum 3 characters";
//     }

//     // Gender Validation
//     if (!form.gender) {
//       newErrors.gender = "Please select your gender";
//     }

//     // Phone Validation
//     if (!/^[0-9]{10}$/.test(form.phone)) {
//       newErrors.phone = "Phone number must be exactly 10 digits";
//     }

//     // Address Validation
//     if (form.address.length < 10) {
//       newErrors.address = "Address must be at least 10 characters";
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//   e.preventDefault();

//   if (validate()) {
//     setUser(form); // ✅ Save user globally
//     navigate("/faceVote"); // 🚀 Move to FaceVote page
//   }
// };


//   const handlePhoneChange = (e) => {
//     const value = e.target.value.replace(/\D/g, "");
//     if (value.length <= 10) {
//       setForm({ ...form, phone: value });
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-100 to-amber-200 p-4">

//       <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-8 transition-all duration-500">

//         {/* Title */}
//         <div className="text-center mb-6">
//           <div className="text-4xl mb-2">🗳️</div>
//           <h2 className="text-2xl font-bold text-gray-800">
//             Smart WebElect
//           </h2>
//           <p className="text-sm text-gray-600">
//             Voter Registration Details
//           </p>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-4">

//           {/* Name */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Full Name
//             </label>
//             <input
//               type="text"
//               placeholder="Enter your full name"
//               className="w-full mt-1 p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-400 focus:outline-none"
//               value={form.name}
//               onChange={(e) =>
//                 setForm({ ...form, name: e.target.value })
//               }
//               required
//             />
//             {errors.name && (
//               <p className="text-xs text-red-600 mt-1">{errors.name}</p>
//             )}
//           </div>

//           {/* Gender */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Gender
//             </label>
//             <select
//               className="w-full mt-1 p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-400 focus:outline-none"
//               value={form.gender}
//               onChange={(e) =>
//                 setForm({ ...form, gender: e.target.value })
//               }
//               required
//             >
//               <option value="">Select Gender</option>
//               <option>Male</option>
//               <option>Female</option>
//               <option>Other</option>
//             </select>
//             {errors.gender && (
//               <p className="text-xs text-red-600 mt-1">{errors.gender}</p>
//             )}
//           </div>

//           {/* Phone */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Phone Number
//             </label>
//             <input
//               type="text"
//               placeholder="Enter 10-digit phone number"
//               className="w-full mt-1 p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-400 focus:outline-none"
//               value={form.phone}
//               onChange={handlePhoneChange}
//               required
//             />
//             {errors.phone && (
//               <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
//             )}
//           </div>

//           {/* Address */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Address
//             </label>
//             <textarea
//               placeholder="Enter your address"
//               className="w-full mt-1 p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-400 focus:outline-none"
//               rows="3"
//               value={form.address}
//               onChange={(e) =>
//                 setForm({ ...form, address: e.target.value })
//               }
//               required
//             />
//             {errors.address && (
//               <p className="text-xs text-red-600 mt-1">{errors.address}</p>
//             )}
//           </div>

//           {/* Button */}
//           <button
//             type="submit"
//             className="w-full mt-4 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-orange-400 to-amber-500 hover:scale-105 hover:shadow-lg transition-all duration-300"
//           >
//             Next – Face Verification
//           </button>
//         </form>

//         <p className="text-xs text-center text-gray-500 mt-6">
//           Powered by Government Secure Voting Initiative
//         </p>
//       </div>
//     </div>
//   );
// }
// }
// export default Register;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    gender: "",
    phone: "",
    address: ""
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};

    if (!/^[A-Za-z\s]{3,}$/.test(form.name)) {
      newErrors.name = "Name must contain only letters and minimum 3 characters";
    }

    if (!form.gender) {
      newErrors.gender = "Please select your gender";
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      newErrors.phone = "Phone number must be exactly 10 digits";
    }

    if (form.address.length < 10) {
      newErrors.address = "Address must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      navigate("/faceVote", { state: form });
    }
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 10) {
      setForm({ ...form, phone: value });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-100 to-amber-200 p-4">

      <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-8 transition-all duration-500">

        <div className="text-center mb-6">
          <div className="text-4xl mb-2"></div>
          <h2 className="text-2xl font-bold text-gray-800">
            Smart WebElect
          </h2>
          <p className="text-sm text-gray-600">
            Voter Registration Details
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full mt-1 p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-400 focus:outline-none"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              required
            />
            {errors.name && (
              <p className="text-xs text-red-600 mt-1">{errors.name}</p>
            )}
          </div>

          {/* Gender */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Gender
            </label>
            <select
              className="w-full mt-1 p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-400 focus:outline-none"
              value={form.gender}
              onChange={(e) =>
                setForm({ ...form, gender: e.target.value })
              }
              required
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
            {errors.gender && (
              <p className="text-xs text-red-600 mt-1">{errors.gender}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Phone Number
            </label>
            <input
              type="text"
              placeholder="Enter 10-digit phone number"
              className="w-full mt-1 p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-400 focus:outline-none"
              value={form.phone}
              onChange={handlePhoneChange}
              required
            />
            {errors.phone && (
              <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
            )}
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Address
            </label>
            <textarea
              placeholder="Enter your address"
              className="w-full mt-1 p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-400 focus:outline-none"
              rows="3"
              value={form.address}
              onChange={(e) =>
                setForm({ ...form, address: e.target.value })
              }
              required
            />
            {errors.address && (
              <p className="text-xs text-red-600 mt-1">{errors.address}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full mt-4 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-orange-400 to-amber-500 hover:scale-105 hover:shadow-lg transition-all duration-300"
          >
            Next – Face Verification
          </button>
        </form>

        <p className="text-xs text-center text-gray-500 mt-6">
          Powered by Government Secure Voting Initiative
        </p>
      </div>
    </div>
  );
}

export default Register;
