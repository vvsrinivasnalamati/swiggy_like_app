import React from "react";
import { useRouteError } from "react-router-dom";

const Error = () => {
  const error = useRouteError();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Oops! Something went wrong</h1>

      {/* Show status code if available */}
      {error?.status ? (
        <p>
          {error.status} : {error.statusText}
        </p>
      ) : (
        <p>Unexpected error occurred.</p>
      )}

      {/* Show message if available */}
      {error?.message && <p>{error.message}</p>}

      {/* Helpful navigation */}
      <button
        onClick={() => (window.location.href = "/")}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Go Home
      </button>
    </div>
  );
};

export default Error;
