import React, { useState, useEffect } from 'react';

const announcements = [
  '🚚 Free Shipping Above ₹999',
  '🔄 30 Days Easy Return & Exchange',
  '💵 Cash On Delivery (COD) Available',
  '🕶️ Premium Hand-Finished Italian Acetate',
];

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % announcements.length);
        setFade(true);
      }, 300); // match transition duration
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-primary text-secondary text-xs py-2 px-4 text-center font-sans tracking-wider transition-all duration-300">
      <div
        className={`transition-opacity duration-300 ${
          fade ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {announcements[index]}
      </div>
    </div>
  );
}
