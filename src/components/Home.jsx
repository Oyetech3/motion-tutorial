import React from 'react';
import { Link } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import {  motion } from 'framer-motion';
import Loader from './Loader';

const hoverVariants = {
  /*visible: {
    x:[0, -20, 20,-20,20,0],
    transition: {
      delay: 2
    }
  },*/
  hover: {
    scale: 1.1,
    textShadow: "0px 0px 8px rgb(255,255,255)",
    boxShadow:  "0px 0px 8px rgb(255,255,255)",
    transition: {
      duration: 0.3,
      repeat: Infinity,
      repeatType: "reverse"
    }
  }
}

const containerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      type: 'spring',
      delay: 0.5
    },
    
  },
  exit: {
    x: '-100vw',
    opacity: 0
  },
  transition: {
    ease: 'easeInOut'
  }
}

const Home = () => {
  
  return (
    <motion.div
    variants={containerVariants}
    initial="hidden"
    animate="visible"
    exit="exit"
    className="home container">
      <h2
      >
        Welcome to Pizza Joint
      </h2>

      <Link to="/base">
        <motion.button
        variants={hoverVariants}
        whileHover="hover"
        
        >
          Create Your Pizza
        </motion.button>
      </Link>
      <Loader />
    </motion.div>
  )
}

export default Home;