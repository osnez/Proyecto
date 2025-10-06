import React from 'react'
import UnderlineLink from './Components/Underline Link/UnderlineLink'

import { motion } from 'framer-motion'

import './style.css'

function Index() {
  // Animaciones de entrada del banner
  const bannerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const sliderVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 1.2, ease: "easeInOut" } },
  };

  return (
    <main className="landing-container">
      <motion.div
        className="banner"
        variants={bannerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="content">
          <motion.h1
            className="left"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.8 } }}
          >
            RINO<span>LABS</span>
          </motion.h1>
          <div className="right">
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 1 } }}
            >
              <img src="/img/logo-tesci.png" alt="logo" />
            </motion.h2>
            <div className="buttons-container">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.5, delay: 0.4 },
                }}
              >
                <UnderlineLink to="/iniciar-sesion" text="INGRESAR" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.5, delay: 0.5 },
                }}
              >
                <UnderlineLink to="/registrarse" text="REGISTRARSE" />
              </motion.div>
            </div>
          </div>
          <motion.div
            className="image"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: 1 } }}
          >
            <img src="img/rhino.png" alt="Rhino" />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="slider"
        style={{
          "--width": "100px",
          "--height": "50px",
          "--quantity": "10",
        }}
        variants={sliderVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="list">
          {[...Array(10)].map((_, index) => (
            <div
              className="item"
              key={index}
              style={{ "--position": index + 1 }}
            >
              <h1>TESCI</h1>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="slider"
        reverse="true"
        style={{
          "--width": "200px",
          "--height": "200px",
          "--quantity": "9",
        }}
        variants={sliderVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="list">
          {[...Array(9)].map((_, index) => (
            <div
              className="item"
              key={index}
              style={{ "--position": index + 1 }}
            >
              <motion.img
                src={`img/labs/lab_${index + 1}.jpg`}
                alt={`Imagen de Laboratorio ${index + 1}`}
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: { duration: 0.8, delay: 0.3 * (index + 1) },
                }}
              />
            </div>
          ))}
        </div>
      </motion.div>
    </main>
  );
}

export default Index