import React from 'react';
import { IoLogoInstagram, IoHeart } from 'react-icons/io5';

const instaPosts = [
  { id: 1, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=400&q=80', likes: '1.2k' },
  { id: 2, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80', likes: '890' },
  { id: 3, image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=400&q=80', likes: '1.5k' },
  { id: 4, image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=400&q=80', likes: '760' },
  { id: 5, image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=400&q=80', likes: '2.1k' },
  { id: 6, image: 'https://images.unsplash.com/photo-1614715838608-dd527c46231d?auto=format&fit=crop&w=400&q=80', likes: '1.1k' },
];

export default function Instagram() {
  return (
    <section className="py-16 px-6 bg-[#F8F8F8] border-b border-border font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-lg mx-auto mb-12">
          <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
            Social Journal
          </span>
          <h2 className="text-3xl font-serif font-bold text-primary">
            Curated on Instagram
          </h2>
          <p className="text-xs text-gray-500 mt-2 font-medium">
            Follow @VisionVault for daily style notes, behind-the-scenes designs, and custom drops.
          </p>
          <div className="h-0.5 w-10 bg-accent mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instaPosts.map((post) => (
            <a
              key={post.id}
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden rounded-xl bg-light-gray border border-border block"
            >
              <img
                src={post.image}
                alt={`Instagram eyewear style post ${post.id}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white gap-2">
                <IoLogoInstagram size={28} className="text-accent" />
                <div className="flex items-center gap-1 text-xs font-semibold">
                  <IoHeart size={14} className="text-red-500" />
                  <span>{post.likes}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
