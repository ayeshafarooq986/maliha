import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to RealEstateSite</h1>
      <p className="mb-6">Find your dream home with us. Explore premium properties today!</p>

      {/* Three property images */}
      <div className="flex justify-center gap-6 flex-wrap">
        <img
          src="/img.jpeg"
          alt="Property 1"
          className="rounded-lg shadow-lg w-64 h-40 object-cover"
        />
        <img
          src="/imag.jpeg"
          alt="Property 2"
          className="rounded-lg shadow-lg w-64 h-40 object-cover"
        />
        <img
          src="/image.jpeg"
          alt="Property 3"
          className="rounded-lg shadow-lg w-64 h-40 object-cover"
        />
      </div>
    </div>
  );
};

export default HomePage;
