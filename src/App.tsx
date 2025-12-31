import React, { useRef, useState } from "react";
import Modal from "./Modal";
import type { FireworksHandlers } from "fireworks-js";
import "./index.css";
import Fireworks from "@fireworks-js/react";
import Starfield from "react-starfield";

const MemoizedStarfield = React.memo(() => <Starfield speedFactor={0} />);

function App() {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const fireworksRef = useRef<FireworksHandlers>(null);

  const launchFireworks = () => {
    if (fireworksRef.current) {
      fireworksRef.current.start();
    }
  };

  const stopFireworks = () => {
    fireworksRef.current?.stop();
  };

  const handleOpenModal = () => {
    launchFireworks();
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    stopFireworks();
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="main-container">
        <MemoizedStarfield />
        <button className="fireworks-trigger" onClick={handleOpenModal}>
          Click Me
        </button>

        {isModalOpen && (
          <Fireworks
            ref={fireworksRef}
            options={{ opacity: 0.5 }}
            style={{
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              position: "fixed",
              background: "transparent",
              zIndex: 9999,
              pointerEvents: "none",
            }}
          />
        )}

        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title="Here's a message from me..."
        >
          <p>Happy New Year!🎆🍾🍻</p>
          {/* <button onClick={handleCloseModal}>Close</button> */}
        </Modal>
      </div>
    </>
  );
}

export default App;
