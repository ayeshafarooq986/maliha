import React from 'react';

const AboutPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">About RealEstateSite</h1>
      <p className="mb-4">
        RealEstateSite helps you find the best properties at the best prices. 
        From apartments to luxury villas, we’ve got it all covered!
      </p>

      {/* About Image */}
      <img
        src="/home.jpeg"
        alt="About Real Estate"
        className="mx-auto rounded-lg shadow-md w-40 h-40 object-cover"
      />
    </div>
  );
};

export default AboutPage;
