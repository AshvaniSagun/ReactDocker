
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function HistoryManager() {
  const navigate = useNavigate();

  const [history, setHistory] = useState(["/"]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Navigate to a new page
  const go = (path) => {
    const updatedHistory = history.slice(0, currentIndex + 1);

    updatedHistory.push(path);

    setHistory(updatedHistory);
    setCurrentIndex(updatedHistory.length - 1);

    navigate(path, { replace: true });
  };

  // Previous page
  const back = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;

      setCurrentIndex(newIndex);
      navigate(history[newIndex], { replace: true });
    }
  };

  // Next page
  const forward = () => {
    if (currentIndex < history.length - 1) {
      const newIndex = currentIndex + 1;

      setCurrentIndex(newIndex);
      navigate(history[newIndex], { replace: true });
    }
  };

  // Jump to any previous page
  const jumpTo = (index) => {
    if (index >= 0 && index < history.length) {
      setCurrentIndex(index);
      navigate(history[index], { replace: true });
    }
  };

  // Soft reload
  const [reload, setReload] = useState(0);

  const refresh = () => {
    setReload(prev => prev + 1);
  };

  return (
    <div style={{ padding: 20 }}>

      <h2>Custom History Manager</h2>

      <button onClick={back} disabled={currentIndex === 0}>
        Back
      </button>

      <button
        onClick={forward}
        disabled={currentIndex === history.length - 1}
      >
        Forward
      </button>

      <button onClick={refresh}>
        Reload
      </button>

      <h3>Navigate to:</h3>

      <button onClick={() => go("/")}>Home</button>
      <button onClick={() => go("/jobs")}>Jobs</button>
      <button onClick={() => go("/jobs/101")}>Job Details</button>
      <button onClick={() => go("/company")}>Company</button>

      <h3>History:</h3>

      {history.map((path, index) => (
        <div key={index}>
          <button
            onClick={() => jumpTo(index)}
            disabled={index === currentIndex}
          >
            {index === currentIndex ? "Current → " : ""}
            {path}
          </button>
        </div>
      ))}

      <h3>Current Index: {currentIndex}</h3>

      {/* Soft reload of route content */}
      <div key={reload}>
        <h3>Current Page: {history[currentIndex]}</h3>
      </div>

    </div>
  );
}

export default HistoryManager;
