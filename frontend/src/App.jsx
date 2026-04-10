import { Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext.jsx';

import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './page/HomePage';
import BookPage from './page/BookPage';
import BookDetailPage from './page/BookDetailPage';
import BookEditPage from './page/BookEditPage';
import AddBookPage from './page/AddBookPage';
import About from './page/About';
import ContactPage from './page/ContactPage';
import CartPage from './page/CartPage';

import './index.css';

function App() {
  return (
    <CartProvider>
      <Header />

      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/books' element={<BookPage />} />
        <Route path="/books/add" element={<AddBookPage />} />
        <Route path='/books/detail/:id' element={<BookDetailPage />} />
        <Route path='/books/edit/:id' element={<BookEditPage />} />
        <Route path='/about' element={<About />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>

      <Footer />
    </CartProvider>
  );
}

export default App;
