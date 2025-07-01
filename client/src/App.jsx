// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Pricing from "./pages/Pricing";
import Blog from "./pages/Blog";
import Login from "./pages/Login";
import Topnavbar from "./components/Topnavbar";
import Contentone from "./components/Contentsection/Contentone";
import Contenttwo from "./components/Contentsection/Contenttwo";
import Contentthree from "./components/Contentsection/Contentthree";
import Contentfour from "./components/Contentsection/Contentfour";
import Contentvideoone from "./components/Contentsection/ContentVideoone";
import Contentfive from "./components/Contentsection/Contentfive";
import ContentEight from "./components/Contentsection/ContentEight";
import Contentnine from "./components/Contentsection/ContentNine";
import Contenttenth from "./components/Contentsection/Contenttenth";
import ContentEleven from "./components/Contentsection/Contenteleven";
const App = () => {
  return (
    <Router>
      <Topnavbar />
      <Navbar />
      <Contentone></Contentone>
      <Contentthree></Contentthree>
      <Contentfour></Contentfour>
      <Contenttwo></Contenttwo>
      <Contentvideoone></Contentvideoone>
      <Contentfive></Contentfive>
      <ContentEight></ContentEight>
      <Contentnine></Contentnine>
      <Contenttenth></Contenttenth>
      <ContentEleven></ContentEleven>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/login" element={<Login />} />
        </Routes>



      </main>
      <Footer />
    </Router>
  );
};

export default App;
