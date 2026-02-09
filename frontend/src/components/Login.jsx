import React, { useState } from 'react';

const Login = () => {
  // ఈమెయిల్ మరియు పాస్‌వర్డ్ స్టోర్ చేయడానికి స్టేట్స్
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault(); // పేజీ రీఫ్రెష్ అవ్వకుండా ఆపుతుంది

    // Backend logic 
    if (email && password) {
      console.log("Logging in with:", email, password);
      alert("Login successful!");
      // Axios
    } else {
      alert("Please fill in all fields.");
    }
  };

  return (
    <div className="flex items-center justify-center mt-12 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">Login</h2>
        
        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2 font-semibold">Email Address</label>
            <input 
              type="email" 
              placeholder="sai@example.com" 
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 mb-2 font-semibold">Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 shadow-lg hover:shadow-blue-200 transition duration-300"
          >
            Login Now
          </button>
        </form>

        <p className="mt-6 text-center text-gray-500">
          Don't have an account? <span className="text-blue-600 cursor-pointer hover:underline">Sign Up</span>
        </p>
      </div>
    </div>
  );
};

export default Login;