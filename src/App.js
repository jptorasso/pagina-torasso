import logo from './logo.svg';
import './App.css';
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Contact from './components/Contact/Contact';
import Services from './Services/Services';

function App() {
  return (
    <div className="App">
      <Header />
      <Services/>
      <Contact/>
      <Footer />
    </div>
  );
}

export default App;
