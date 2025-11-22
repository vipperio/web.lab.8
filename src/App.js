import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ItemPage from './pages/ItemPage';
import CartPage from './pages/CartPage';
import './App.css';

const initialAnimals = [
  {
    id: '1',
    title: 'Christian',
    description: 'The king of the savanna. Very proud and strong, loves to roar.',
    expense: 150,
    type: 'cat',
    img: '/img/cat.jpg',
  },
  {
    id: '2',
    title: 'Roger',
    description: 'A friendly golden retriever. Loves to play fetch.',
    expense: 80,
    type: 'dog',
    img: '/img/dog.jpg',
  },
  {
    id: '3',
    title: 'Bob',
    description: 'A frustraiting marmot is hunting to eat plants.',
    expense: 30,
    type: 'marmot',
    img: '/img/marmot.jpg',
  },
  {
    id: '4',
    title: 'Joseph',
    description: 'A small and curious hamster. Runs on his wheel all night.',
    expense: 10,
    type: 'hamster',
    img: '/img/hamster.jpg',
  },
  {
    id: '5',
    title: 'Leonardo',
    description: 'A wise old turtle. Moves slowly, eats slowly.',
    expense: 5,
    type: 'turtle',
    img: '/img/turtle.jpg',
  },
  {
    id: '6',
    title: 'Casper',
    description: 'Another cat, but this one is small and playful.',
    expense: 40,
    type: 'cat',
    img: '/img/cat2.jpg', // Потрібно додати нові фото
  },
];

function App() {
  const [animals, setAnimals] = useState(initialAnimals);

  return (
    <div className="wrapper">
      <Header />

      <main className="page-container">
        <Routes>
          <Route path="/" element={<HomePage animals={animals} />} />
          <Route path="/catalog" element={<CatalogPage animals={animals} />} />
          <Route path="/catalog/:id" element={<ItemPage animals={animals} />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;