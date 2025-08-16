import React, { useState } from 'react';

export default function Delivery() {
  const [activeBox, setActiveBox] = useState(null);
  const [inputValue, setInputValue] = useState("");

  const labels = [
    "Ideas Order ID",
    "Courier Track Number",
    "Email",
    "Phone Number"
  ];

  return (
    <div className="container mt-5">
      <hr className='h-100'/>
      <h1 className="text-center mb-4">Track Orders</h1>

      {/* Four Boxes */}
      <div className="row text-center mb-4">
        {labels.map((label, index) => (
          <div key={index} className="col-12 col-md-3 mb-3">
            <div
              className="bg-dark text-white rounded p-4 h-25 d-flex align-items-center justify-content-center"
              style={{ cursor: "pointer" }}
              onClick={() => setActiveBox(index)}
            >
              <strong>{label}</strong>
            </div>
          </div>
        ))}
      </div>

      {/* Input field + Button below all boxes */}
      {activeBox !== null && (
        <div className="row justify-content-center">
          <div className="col-12 col-md-6">
            <input
              type={activeBox === 2 ? "email" : activeBox === 3 ? "tel" : "text"}
              className="form-control mb-3"
              placeholder={`Enter ${labels[activeBox]}`}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button
              className="btn"
              style={{
                backgroundColor: "#90EE90", // light green
                color: "white",
                fontWeight: "bold",
                width: "100%"
              }}
            >
              Track Order
            </button>
            <p className='text-center'><a href="/login" className='text-decoration-none'>Login</a> to view all past orders</p>
          </div>
        </div>
      )}
    </div>
  );
}
