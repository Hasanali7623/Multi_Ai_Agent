import React from 'react';

const Footer = () => {
  return (
    <footer className="mt-auto py-4 text-center text-sm text-gray-500 dark:text-gray-400">
      <p>© {new Date().getFullYear()} Multi-Agent AI Productivity Platform. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
