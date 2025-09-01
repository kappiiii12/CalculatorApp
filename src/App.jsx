import { useState } from "react";
import Display from "./components/Display";
import Button from "./components/Button";

function App() {
  const [value, setValue] = useState("0");

  const handleClick = (input) => {
    if (value === "0" && input !== ".") {
      setValue(input);
    } else {
      setValue(value + input);
    }
  };

  const handleClear = () => setValue("0");

  const handleEqual = () => {
    try {
      // eslint-disable-next-line no-eval
      setValue(eval(value).toString());
    } catch {
      setValue("Error");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black px-4">
      {/* Calculator Container */}
      <div className="bg-black rounded-2xl p-4 w-full max-w-[400px] sm:max-w-[500px] lg:max-w-[600px]">
        {/* Display */}
        <Display value={value} />

        {/* Buttons Grid */}
        <div className="grid grid-cols-4 gap-2 sm:gap-3 mt-2">
          <Button label="AC" onClick={handleClear} type="function" />
          <Button label="+/-" onClick={() => {}} type="function" />
          <Button label="%" onClick={() => {}} type="function" />
          <Button label="÷" onClick={() => handleClick("/")} type="operator" />

          <Button label="7" onClick={() => handleClick("7")} type="number" />
          <Button label="8" onClick={() => handleClick("8")} type="number" />
          <Button label="9" onClick={() => handleClick("9")} type="number" />
          <Button label="×" onClick={() => handleClick("*")} type="operator" />

          <Button label="4" onClick={() => handleClick("4")} type="number" />
          <Button label="5" onClick={() => handleClick("5")} type="number" />
          <Button label="6" onClick={() => handleClick("6")} type="number" />
          <Button label="-" onClick={() => handleClick("-")} type="operator" />

          <Button label="1" onClick={() => handleClick("1")} type="number" />
          <Button label="2" onClick={() => handleClick("2")} type="number" />
          <Button label="3" onClick={() => handleClick("3")} type="number" />
          <Button label="+" onClick={() => handleClick("+")} type="operator" />

          <Button label="0" onClick={() => handleClick("0")} type="zero" />
          <Button label="." onClick={() => handleClick(".")} type="number" />
          <Button label="=" onClick={handleEqual} type="operator" />
        </div>
      </div>
    </div>
  );
}

export default App;
