import React, { useEffect, useRef } from 'react';
import { useSearch } from '../../context/SearchContext';
import { useNavigate } from 'react-router-dom';
import { IoCloseOutline, IoSearchOutline } from 'react-icons/io5';

const popularTags = ['Ray-Ban', 'Blue Light', 'Round', 'Aviator', 'Cat Eye', 'Prada'];

export default function SearchModal() {
  const { isOpen, searchQuery, setSearchQuery, closeSearch } = useSearch();
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      closeSearch();
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleTagClick = (tag) => {
    closeSearch();
    navigate(`/shop?search=${encodeURIComponent(tag)}`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-white/95 backdrop-blur-md transition-all duration-500 ease-out flex flex-col justify-start pt-24 px-6 md:px-24">
      {/* Close Button */}
      <button
        onClick={closeSearch}
        className="absolute top-8 right-8 text-primary hover:text-accent transition-colors duration-300 p-2 cursor-pointer"
        aria-label="Close search"
      >
        <IoCloseOutline size={36} />
      </button>

      <div className="max-w-3xl w-full mx-auto">
        <form onSubmit={handleSubmit} className="relative border-b-2 border-primary pb-4 flex items-center">
          <IoSearchOutline className="text-muted mr-4" size={28} />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search Products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-2xl md:text-4xl font-sans tracking-wide bg-transparent border-none outline-none placeholder:text-muted/50 text-primary"
          />
        </form>

        <div className="mt-12 animate-fade-in-up">
          <p className="text-xs uppercase tracking-widest text-muted mb-4 font-sans font-semibold">
            Popular Searches
          </p>
          <div className="flex flex-wrap gap-3">
            {popularTags.map((tag) => (
              <button
                key={tag}
                onClick={() => handleTagClick(tag)}
                className="px-4 py-2 border border-border rounded-full text-sm font-sans hover:border-primary hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
