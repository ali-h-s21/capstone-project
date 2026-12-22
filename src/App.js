import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import { BrowserRouter } from "react-router-dom";
import WeekSpecials from "./components/WeekSpecials";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Nav />
      <main className="home-main">
        <Hero />
        <WeekSpecials />
        <Testimonials />
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
