import React from 'react';

const ContactPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
      <p>Email: support@realestatesite.com</p>
      <p>Phone: +92 300 5566778</p>
      <p className="mt-4">Visit us for personalized property consultations.</p>

      {/* Contact Image */}
      <img
        src="/hot.jpeg"
        alt="Contact Real Estate"
        className="mx-auto mt-6 rounded-lg shadow-md w-48 h-32 object-cover"
      />
    </div>
  );
};

export default ContactPage;
