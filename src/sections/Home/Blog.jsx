import React from 'react';
import { Link } from 'react-router-dom';
import { blogs } from '../../data/blogs';
import { IoCalendarOutline, IoTimeOutline, IoArrowForwardOutline } from 'react-icons/io5';

export default function Blog() {
  return (
    <section className="py-16 px-6 bg-white border-b border-border font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-lg mx-auto mb-12">
          <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
            Journal
          </span>
          <h2 className="text-3xl font-serif font-bold text-primary">
            Eye Care & Fashion Guide
          </h2>
          <div className="h-0.5 w-10 bg-accent mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((post) => (
            <article
              key={post.id}
              className="group bg-white border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              {/* Cover Image */}
              <div className="aspect-[16/10] overflow-hidden bg-light-gray relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Text Info */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex gap-4 text-[10px] text-gray-400 font-semibold mb-3">
                    <span className="flex items-center gap-1">
                      <IoCalendarOutline />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <IoTimeOutline />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="font-serif font-bold text-md text-primary mb-3 group-hover:text-accent transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-3 mb-4">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex justify-between items-center border-t border-border pt-4 mt-auto">
                  <span className="text-[10px] text-gray-400 font-bold uppercase">
                    By {post.author}
                  </span>
                  <Link
                    to={`/blog/${post.id}`}
                    className="text-xs font-bold text-accent group-hover:text-primary transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <span>Read Article</span>
                    <IoArrowForwardOutline className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
