import "./App.css";
import { useState } from "react";
import Container from "./Components/Container";
import Popup from "./Components/Popup";

function App() {
  const [mail, setMail] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div>
      {showPopup ? (
        <Popup
          mail={mail}
          showPopup={showPopup}
          setShowPopup={setShowPopup}
          setMail={setMail}
        />
      ) : (
        <Container
          mail={mail}
          showPopup={showPopup}
          setShowPopup={setShowPopup}
          setMail={setMail}
        />
      )}
    </div>
  );
}

export default App;
