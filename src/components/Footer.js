import React from 'react';

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="text-center py-4 bg-dark text-light mt-5">
      <p>&copy; {year} Brew Haven. All rights reserved.</p>
    </footer>
  );
};

export default Footer;