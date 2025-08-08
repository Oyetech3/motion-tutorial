import React, { useState } from 'react';
import { Route, Routes, useLocation } from "react-router-dom"; // v6 uses Routes instead of Switch
import Header from './components/Header';
import Base from './components/Base';
import Toppings from './components/Toppings';
import Order from './components/Order';
import Home from './components/Home';
import { AnimatePresence } from 'framer-motion';
import Modal from './components/Modal';

function App() {
  const [pizza, setPizza] = useState({ base: "", toppings: [] });
  const [showModal, setShowModal] = useState(false);

  const location = useLocation()

  const addBase = (base) => {
    setPizza({ ...pizza, base });
  };
  
  const addTopping = (topping) => {
    let newToppings;
    if (!pizza.toppings.includes(topping)) {
      newToppings = [...pizza.toppings, topping];
    } else {
      newToppings = pizza.toppings.filter(item => item !== topping);
    }
    setPizza({ ...pizza, toppings: newToppings });
  };

  return (
    <>
      <Header />
      <Modal showModal={showModal}  />
      <AnimatePresence exitBeforeEnter onExitComplete={() => setShowModal(false)}>
        <Routes location={location} key={location.key}>
          <Route path="/" element={<Home />} />
          <Route path="/base" element={<Base addBase={addBase} pizza={pizza} />} />
          <Route path="/toppings" element={<Toppings addTopping={addTopping} pizza={pizza} />} />
          <Route path="/order" element={<Order pizza={pizza} />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;
