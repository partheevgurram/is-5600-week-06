// src/components/Button.jsx
import React from 'react';

const Button = ({ text, handleClick, disabled }) => {
  return (
    <button
      className="ba b--black-10 bg-white black-80 br2 ph3 pv2 mh2"
      onClick={handleClick}
      disabled={disabled}
    >
      {text}
    </button>
  );
};

export default Button;
