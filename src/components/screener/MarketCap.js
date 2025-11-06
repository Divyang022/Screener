import React, { useState } from "react";
import { Range } from "react-range";

const MarketCapFilter = () => {
  const MIN = 0;
  const MAX = 2011466.74;

  const [values, setValues] = useState([453947.81, 1386805.74]);

  const reset = () => setValues([MIN, MAX]);

  return (
    <div className="card p-3 border-0">
      

      {/* Dual Handle Slider */}
      <Range
        step={1000}
        min={MIN}
        max={MAX}
        values={values}
        onChange={(val) => setValues(val)}
        renderTrack={({ props, children }) => (
          <div
            {...props}
            style={{
              height: "6px",
              width: "100%",
              background: `linear-gradient(to right, #dee2e6 ${((values[0] - MIN) / (MAX - MIN)) * 100}%, #0d6efd ${((values[0] - MIN) / (MAX - MIN)) * 100}%, #0d6efd ${((values[1] - MIN) / (MAX - MIN)) * 100}%, #dee2e6 ${((values[1] - MIN) / (MAX - MIN)) * 100}%)`,
              borderRadius: "3px",
            
            }}
          >
            {children}
          </div>
        )}
        renderThumb={({ props }) => (
          <div
            {...props}
            style={{
              height: "16px",
              width: "16px",
              borderRadius: "50%",
              backgroundColor: "#0d6efd",
              
            }}
          />
        )}
      />
      <br></br>

      {/* Numeric Inputs */}
      <div className="d-flex align-items-center justify-content-between mt-3">
        <input
          type="number"
          className="form-control text-center"
          value={values[0]}
          style={{ width: "150%", fontSize: "0.8rem", padding: "6px 8px" }}
          onChange={(e) => setValues([+e.target.value, values[1]])}
        />
        <span className="mx-2 text-secondary">to</span>
        <input
          type="number"
          className="form-control text-center"
          value={values[1]}
          style={{ width: "150%", fontSize: "0.8rem", padding: "6px 8px" }}
          onChange={(e) => setValues([values[0], +e.target.value])}
        />
      </div>

      {/* Buttons */}
      <div className="d-flex justify-content-around mt-3">
        <button className="btn btn-outline-secondary btn-sm">Smallcap</button>
        <button className="btn btn-outline-secondary btn-sm">Midcap</button>
        <button className="btn btn-outline-secondary btn-sm">Largecap</button>
      </div>
    </div>
  );
};

export default MarketCapFilter;
