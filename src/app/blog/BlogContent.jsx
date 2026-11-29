"use client";
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../Component/Navbar';
import useDeviceType from '../../../hooks/useDeviceType'; // <-- Adjust path if needed

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Footer } from '../Component/Footer';

const Page = () => {
  const [data, setData] = useState([]);
  const deviceType = useDeviceType();
  const isTv = deviceType === "tv";

  const getData = async () => {
    try {
      const res = await axios.get("/api/blogGet");
      console.log(res.data.posts[0].description);
      setData(res.data.posts);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  if (deviceType === "unknown") return null;

  return (
    <div className="min-h-screen overflow-x-hidden bg-warm-100 text-navy-950">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">Ideas for curious minds</p>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-navy-950 sm:text-4xl">The Varunam Journal</h1>
          <p className="mt-3 text-base leading-relaxed text-navy-700">Learning insights, student stories, and practical ideas from our community.</p>
        </div>
      <div className="grid gap-6 md:grid-cols-2">
        {data &&
          data.map((item, index) => (
            <div
              key={index}
              className="flex w-full flex-col gap-4 overflow-hidden rounded-2xl border border-warm-200 bg-white p-4 shadow-subtle transition-shadow hover:shadow-card sm:p-6"
            >
              {/* Title */}
              <h2 className="text-xl font-extrabold text-navy-950 sm:text-2xl">
                {item.title}
              </h2>

              {/* Image (TV-aware width) */}
              <div className={`mx-auto aspect-[16/9] w-full ${isTv ? "2xl:w-[50%] max-h-[40%]" : "2xl:w-[80%]"} overflow-hidden rounded-xl bg-warm-100`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className={`w-full h-full object-cover
              ${isTv ? "mx-auto max-w-[70vw] max-h-full rounded-3xl" : "max-w-[90vw] max-h-full"} 2xl:max-w-[60vw]`}
                />
              </div>

              {/* Description */}
              <div className="prose max-w-none text-sm leading-relaxed text-navy-800 sm:text-base">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {item.description}
                </ReactMarkdown>
              </div>

              {/* Author */}
              <p className="flex items-center justify-center gap-1 border-t border-warm-200 pt-3 text-sm text-navy-600">
                {item.author}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-4 h-4 sm:w-5 sm:h-5"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.403 12.652a3 3 0 0 0 0-5.304 3 3 0 0 0-3.75-3.751 3 3 0 0 0-5.305 0 3 3 0 0 0-3.751 3.75 3 3 0 0 0 0 5.305 3 3 0 0 0 3.75 3.751 3 3 0 0 0 5.305 0 3 3 0 0 0 3.751-3.75Zm-2.546-4.46a.75.75 0 0 0-1.214-.883l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
                    clipRule="evenodd"
                  />
                </svg>
              </p>
            </div>
          ))}
        {data.length === 0 && (
          <p className="rounded-2xl border border-dashed border-warm-300 bg-white p-8 text-center text-sm text-navy-600 md:col-span-2">
            No articles are available yet. Please check back soon.
          </p>
        )}
      </div>
      </main>
      <Footer />
    </div>
  );
};

export default Page;