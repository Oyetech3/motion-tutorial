import React from 'react'
// eslint-disable-next-line no-unused-vars
import {  motion, useCycle } from 'framer-motion';

const loaderVariants = {
    animationOne: {
        x: [-20, 20],
        y: [0, -30],
        transition: {
            x: {
                repeat: Infinity,
                repeatType: "reverse",
                duration: 0.5
            },
            y: {
                repeat: Infinity,
                repeatType: "reverse",
                duration: 0.25,
                ease: "easeOut"
            },
            
        }
    },
    animationTwo: {
        y: [0, -40],
        x: 0,
        transition: {
            y: {
                repeat: Infinity,
                repeatType: "reverse",
                duration: 0.25,
                ease: "easeOut"
            }
        }
    }
}

export default function Loader() {
    const [ animation, cycleAnimation ] = useCycle("animationOne", "animationTwo")
  return (
    <>
        <motion.div
        className='loader'
        variants={loaderVariants}
        animate={animation}
        >
        
        </motion.div>
        <div onClick={() => cycleAnimation()}>Cycle Loader</div>
    </>
  )
}
