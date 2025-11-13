import { useState } from "react";
export default function App() {
  const [stepCounter, setStepCounter] = useState(1);
  const [countCounter, setCountCounter] = useState(0);

  const today = new Date();
  const futureDate = new Date();
  const pastDate = new Date();

  const todayFormatted = today.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  futureDate.setDate(today.getDate() + countCounter);
  pastDate.setDate(today.getDate() - countCounter * -1);

  const futureDateFormatted = futureDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const pastDateFormatted = pastDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  function handleStepIncrease() {
    setStepCounter(stepCounter + 1);
  }
  function handleStepDecrease() {
    setStepCounter(stepCounter > 1 ? stepCounter - 1 : stepCounter);
  }
  function handleCountIncrease() {
    setCountCounter(countCounter + stepCounter);
  }
  function handleCountDecrease() {
    setCountCounter(countCounter - stepCounter);
  }

  return (
    <>
      <h1 className="main-heading">Ashish Bhatnagar</h1>
      <div className="main-container">
        <div className="step-box">
          <button className="step-button" onClick={handleStepIncrease}>
            +
          </button>
          <span className="step-value">Step : {stepCounter}</span>
          <button className="step-button" onClick={handleStepDecrease}>
            -
          </button>
        </div>
        <div className="count-box">
          <button className="count-button" onClick={handleCountIncrease}>
            +
          </button>
          <span className="count-value">Count : {countCounter}</span>
          <button className="count-button" onClick={handleCountDecrease}>
            -
          </button>
        </div>
        <div className="message-box">
          <p className="message">
            {countCounter > 0
              ? `${countCounter} days after today (  ${todayFormatted} ) the date will be ${futureDateFormatted}`
              : `${
                  countCounter * -1
                } days before today (  ${todayFormatted} ) the date was ${pastDateFormatted}`}
          </p>
        </div>
        <div className="reset">
          <button
            className="reset-button"
            onClick={() => {
              setStepCounter(1);
              setCountCounter(0);
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </>
  );
}
