import logo from './logo.svg';
import './App.css';

import Hotels from "./components/Hotels"
import HotelByName from './components/HotelByName';

function App() {
  return (
    <main>
      <Hotels />
      <HotelByName hotelName="Hotel 1" />
    </main>
  );
}

export default App;
