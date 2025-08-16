// App.js
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Categories from './components/Categories';
import Filters from './components/Filters';
import Navbar from './components/Navbar';
import TopLinks from './components/TopLinks';
import { GridProvider } from "./Context/GridContext";
import { CartProvider } from './Context/CartContext';
import Home from './components/Home';
import AddToCart from './components/AddToCart';
import Login from './components/Login';
import Register from './components/Register';
import LookBook from './components/LookBook';
import IdeasReward from './components/IdeasReward';
import Footer from './components/Footer'; // ✅ Import Footer
import Delivery from './components/Delivery';


function App() {
  return (
    <CartProvider>
      <GridProvider>
        <Router>
          <Navbar />
          <TopLinks />

          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Categories />
                  <Filters />
                  <Home />
                  <AddToCart />
                </>
              }
            />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/lookbook" element={<LookBook />} />
            <Route path="/ideasreward" element={<IdeasReward />} />
            <Route path="/delivery" element={<Delivery />} />

          </Routes>

          {/* ✅ Footer renders after all page content */}
          <Footer />
        </Router>
      </GridProvider>
    </CartProvider>
  );
}

export default App;
