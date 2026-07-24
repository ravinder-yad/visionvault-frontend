import React from 'react';
import { useNavigate } from 'react-router-dom';
import { faceShapes } from '../../data/categories';

export default function FaceShapeGuide() {
  const navigate = useNavigate();

  const handleFaceShapeClick = (shapeId) => {
    navigate(`/shop?faceShape=${shapeId}`);
  };

  return (
    <section className="py-16 px-6 bg-[#F8F8F8] border-b border-border font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-lg mx-auto mb-12">
          <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
            Aesthetic Advisor
          </span>
          <h2 className="text-3xl font-serif font-bold text-primary">
            Shop By Face Shape
          </h2>
          <p className="text-xs text-gray-400 mt-2">
            Find the perfect frame structure that balances and enhances your unique features.
          </p>
          <div className="h-0.5 w-10 bg-accent mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {faceShapes.map((shape) => (
            <div
              key={shape.id}
              onClick={() => handleFaceShapeClick(shape.id)}
              className="group relative bg-white border border-border rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300 hover:border-accent flex flex-col"
            >
              {/* Image Container */}
              <div className="relative aspect-square overflow-hidden bg-light-gray">
                <img
                  src={shape.image}
                  alt={shape.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300" />
              </div>

              {/* Text Info */}
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-serif font-bold text-md text-primary mb-1 group-hover:text-accent transition-colors">
                    {shape.name}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed mb-4">
                    {shape.description}
                  </p>
                </div>
                <div className="border-t border-border pt-3">
                  <span className="text-[10px] text-accent font-bold tracking-wider block uppercase mb-0.5">
                    Recommended Frames:
                  </span>
                  <p className="text-xs font-semibold text-primary">{shape.recommended}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
