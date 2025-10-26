import './App.css';
import Blog from "./pages/Blog/Blog";
import {Route, Routes} from "react-router-dom";
import Home from "./pages/home/Home";

function App() {

  return (
      <Routes>
        <Route path="/blog" element={<Blog />} />
        <Route path="/home" element={<Home />} />
      </Routes>
  )
}

export default App;
