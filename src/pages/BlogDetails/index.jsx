import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { blogs } from '../../data/blogs';
import { IoArrowUndoOutline, IoCalendarOutline, IoTimeOutline, IoPersonOutline } from 'react-icons/io5';

export default function BlogDetails() {
  const { id } = useParams();
  const post = blogs.find((b) => b.id === parseInt(id));

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center font-sans">
        <h2 className="text-2xl font-serif font-bold text-primary mb-4">Article Not Found</h2>
        <Link to="/" className="btn-primary py-2 px-6">
          Back to Home
        </Link>
      </div>
    );
  }

  // Related articles filter
  const suggestions = blogs.filter((b) => b.id !== post.id).slice(0, 2);

  return (
    <>
      <Helmet>
        <title>{post.title} | Journal | VisionVault</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      <div className="max-w-4xl mx-auto px-6 py-12 font-sans">
        {/* Back navigation */}
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent mb-8 hover:underline"
        >
          <IoArrowUndoOutline />
          <span>Back to Home</span>
        </Link>

        {/* Article Meta */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 font-semibold mb-4">
            <span className="flex items-center gap-1">
              <IoCalendarOutline />
              {post.date}
            </span>
            <span className="flex items-center gap-1">
              <IoTimeOutline />
              {post.readTime}
            </span>
            <span className="flex items-center gap-1">
              <IoPersonOutline />
              By {post.author}
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-black text-primary leading-tight">
            {post.title}
          </h1>
        </div>

        {/* Large Cover Image */}
        <div className="aspect-[21/9] rounded-2xl overflow-hidden bg-light-gray mb-10 border border-border">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover select-none"
          />
        </div>

        {/* Article Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main content body (Span 8) */}
          <div className="lg:col-span-8 space-y-6 text-sm text-gray-600 leading-relaxed font-sans">
            {post.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Sidebar recommendations (Span 4) */}
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-border pt-10 lg:pt-0 lg:pl-8 space-y-6">
            <h3 className="text-xs uppercase font-extrabold tracking-widest text-primary mb-4">
              Suggested Reading
            </h3>
            
            <div className="space-y-6">
              {suggestions.map((s) => (
                <Link key={s.id} to={`/blog/${s.id}`} className="group block space-y-2">
                  <div className="aspect-[16/10] rounded-xl overflow-hidden bg-light-gray border border-border">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <h4 className="font-serif font-bold text-xs text-primary group-hover:text-accent transition-colors line-clamp-2">
                    {s.title}
                  </h4>
                  <span className="text-[9px] text-gray-400 font-semibold block">{s.date}</span>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
