import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to Coursera.org</h1>
      <p className="mb-6">
        Learn skills online with top instructors and universities worldwide.
      </p>

      {/* Pic */}
      <img
        src="/img.jpeg"
        alt="Coursera Logo"
        className="mx-auto w-40 h-40 rounded-lg shadow-md object-cover"
      />
    </div>
  );
};

export default HomePage;
