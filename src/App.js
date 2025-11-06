import './App.css';
import Cards from './components/Cards'
import Slides from './components/Slides'
import Chart from './components/Chart'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import FilterPanel from './components/screener/FilterPanel';
import MarketCap from './components/screener/MarketCap';
import Table from './components/filter/Table';
import Navbar from './components/Navbar/Navbar';

function App() {
  return (

    <>
    <Navbar/>
    <div className="App" style={{ display: 'flex', paddingTop: "8%", paddingLeft: "20px" }}>
      <div style={{
        flex: "0 0 250px",
        position: 'sticky',
        top: '20.5%', // Same as your padding-top
        height: 'fit-content'
      }}>
        <FilterPanel/>
      </div>
  
      <div style={{ flex: "1" }}>
        <Table/>
      </div>
    </div>
    </>
  );
}

export default App;
