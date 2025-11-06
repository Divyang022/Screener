import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import MarketCap from "./MarketCap";

const FilterSidebar = () => {
  const [marketCap, setMarketCap] = useState([0, 2011466.74]);
  // Track open state for each panel individually
  const [openPanels, setOpenPanels] = useState({
    stockUniverse: false,
    sector: false,
    marketCap: false,
    closePrice: false,
  });

  const togglePanel = (panelName) => {
    setOpenPanels({
      ...openPanels,
      [panelName]: !openPanels[panelName], // toggle only this panel
    });
  };

  const resetFilters = () => {
    setMarketCap([0, 2011466.74]);
  };

  return (
    <div className="card shadow-sm p-3" style={{ width: "20rem" }}>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h6 className="mb-0 text-secondary">No filters applied</h6>
        <button
          className="btn btn-link text-decoration-none"
          onClick={resetFilters}
        >
          Reset all
        </button>
      </div>

      {/* Stock Universe */}
      <div className="accordion mb-2" id="filterAccordion">
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingOne">
            <button
              className="accordion-button collapsed"
              onClick={() => togglePanel("stockUniverse")}
            >
              Stock Universe
            </button>
            {openPanels.stockUniverse && (
              <div className="accordion-body">
                <select className="form-select">
                  <option value="">Select</option>
                  <option>Nifty 500</option>
                  <option>Nifty Smallcap 100</option>
                  <option>NIFTY 50</option>
                  <option>Nifty Midcap 100</option>
                  <option>NIFTY 100</option>
                </select>
              </div>
            )}
          </h2>
          <div
            id="stockUniverse"
            className="accordion-collapse collapse"
            data-bs-parent="#filterAccordion"
          >
            <div className="accordion-body">
              <select className="form-select">
                <option value="">Select</option>
                <option>NSE</option>
                <option>BSE</option>
              </select>
            </div>
          </div>
        </div>

        {/* Sector */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingTwo">
            <button
              className="accordion-button collapsed"
              onClick={() => togglePanel("sector")}
            >
              Sector
            </button>
            {openPanels.sector && (
              <div className="accordion-body">
                <select className="form-select">
                  <option value="">Select</option>
                  <option>IT</option>
                  <option>Finance</option>
                  <option>Energy</option>
                </select>
              </div>
            )}
          </h2>
        </div>

        {/* Market Cap */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingThree">
            <button
              className="accordion-button collapsed"
              onClick={() => togglePanel("marketCap")}
            >
              Market Cap
            </button>

            {openPanels.marketCap && (
              <div className="accordion-body">
                <MarketCap />
              </div>
            )}
          </h2>
        </div>

        {/* Close Price */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingThree">
            <button
              className="accordion-button collapsed"
              onClick={() => togglePanel("closePrice")}
            >
              Close Price
            </button>

            {openPanels.closePrice && (
              <div className="accordion-body">
                <MarketCap />
              </div>
            )}
          </h2>
        </div>
      </div>

      <button className="btn btn-dark w-100 mt-3">+ Add Filter</button>
    </div>
  );
};

export default FilterSidebar;
