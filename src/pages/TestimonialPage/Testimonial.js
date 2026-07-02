import React from "react";

const Testimonial = ({ user, image, message }) => {
  return (
    <div className="card">
      <div className="testimonial-header">
        <img className="testimonial-avatar" alt={user} src={image} loading="lazy" />
        <div>
          <p className="font-bold text-xl">{user}</p>
          <p className="text-blue-500 text-sm">Verified Client</p>
        </div>
      </div>
      <p className="testimonial-message">{message}</p>
    </div>
  );
};

export default Testimonial;
