import "./App.css";

function App() {
  return (
    <>
      <div
        style={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          fontFamily: "Arial, sans-serif",
        }}
      >
        {/* Docker Icon */}
        <img
          src="https://www.docker.com/wp-content/uploads/2022/03/Moby-logo.png"
          alt="Docker Logo"
          style={{
            width: "140px",
            height: "auto",
            marginBottom: "20px",
          }}
        />
        {/* Heading */}
        <h1 style={{ fontSize: "28px", color: "#333" }}>
          Welcome to my Docker React App
        </h1>
      </div>
    </>
  );
}

export default App;
