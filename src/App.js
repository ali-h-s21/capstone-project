import "./App.css";
import Header from "./components/Header";
import Nav from "./components/Nav";
import { BrowserRouter } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Nav />
    </BrowserRouter>
  );
}

export default App;
