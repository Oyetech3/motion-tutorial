import React, { useState } from 'react';
// eslint-disable-next-line no-unused-vars  
import { AnimatePresence, motion } from 'framer-motion';


const containereVariants = {
  hidden: {
    x: '100vw',
    opacity: 0
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      mass: 0.4,
      damping: 8,
      type: 'spring',
      when: "beforeChildren",
      staggerChildren: 0.5
    }
  }
}

const childVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1
  }
}

const Order = ({ pizza }) => {
  const [ show, setShow ] = useState(true)
  
    setTimeout(() => {
      setShow(false)
    } ,4000)
  return (
    <motion.div className="container order"
    variants={containereVariants}
    initial="hidden"
    animate="visible"
    >
      <AnimatePresence
      >
      {
        show && 
        <motion.h2 exit={{y: -1000}}>Thank you for your order :)</motion.h2>
      }
      </AnimatePresence>
      <motion.p variants={childVariants}>You ordered a {pizza.base} pizza with:</motion.p>
      <motion.div variants={childVariants}>
        {pizza.toppings.map(topping => <div key={topping}>{topping}</div>)}
      </motion.div>
    </motion.div>
  )
}

export default Order;