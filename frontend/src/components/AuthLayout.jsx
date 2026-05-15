import React from 'react';
import { motion } from 'framer-motion';

const AuthLayout = ({ children, title, subtitle, quote, author, image }) => {
  return (
    <div className="auth-wrapper">
      <div className="auth-image-side">
        <img src={image || "/images/auth-bg.png"} alt="Auth Background" className="auth-bg-img" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="quote-container"
        >
          <p className="quote-text">"{quote}"</p>
          <p className="quote-author">— {author}</p>
        </motion.div>
      </div>
      
      <div className="auth-form-side">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="auth-form-container"
        >
          <div className="auth-header">
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>
          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default AuthLayout;
