import { Navbar } from "./components/Navbar";
import { WeatherApp } from "./pages/WeatherApp";

function App() {

  return (
    <div className="app-container">
      <Navbar/>
      <main>
        <WeatherApp />
      </main>
    </div>
  );
}
export default App;