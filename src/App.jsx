import { useState } from 'react'

function App() {
  const [isWhite, setIsWhite] = useState(true)

  function toggleMode() {
    setIsWhite(!isWhite);
  }
 return (
  <> 
    <div
      style={{
        backgroundColor: isWhite ? "white" : "black",
        height: "100vh",
      }}
    >
      <button style={{ backgroundColor: isWhite ? "lightgray" : "darkgray", color: isWhite ? "black" : "white", borderRadius: "90%" }} onClick={toggleMode}>
      Change Mode
      </button>

      <h1 style={{ color: isWhite ? "black" : "white" }}>Hello!</h1>
    </div>
    </>

  );
}

export default App
