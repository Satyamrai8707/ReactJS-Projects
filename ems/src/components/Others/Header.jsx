import React from "react";

const Header = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px",
        backgroundColor: "#020617",
        color: "#fff",
      }}
    >
      <h1 style={{ margin: 0 }}>
        Hello <br /> <span>Satyam 👋</span>
      </h1>

      <button
        style={{
          padding: "8px 16px",
          borderRadius: "4px",
          border: "none",
          backgroundColor: "#ef4444",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        Log Out
      </button>
    </div>
  );
};

export default Header;
