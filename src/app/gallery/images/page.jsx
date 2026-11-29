"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../../Component/Navbar";
import { motion } from "framer-motion";
import useDeviceType from "../../../../hooks/useDeviceType";
import { Footer } from "../../Component/Footer";

const Page = () => {
  const [data, setData] = useState([]);

  const deviceType = useDeviceType();
  const isTv = deviceType === "tv";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/api/ImageGet");
        setData(res.data.image);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  if (deviceType === "unknown") return null;

  return (
    <div className="min-h-screen overflow-x-hidden bg-warm-100 text-navy-950">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <header className="mb-8 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">Varunam memories</p>
        <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-navy-950 sm:text-4xl">Photo gallery</h1>
      </header>

      {/* Buttons */}
      <div className="mx-auto mb-8 flex max-w-xl justify-center gap-3 rounded-2xl border border-warm-200 bg-white p-3 shadow-subtle">
        <button className="rounded-xl border border-navy-900 bg-navy-900 px-4 py-2.5 font-semibold text-white transition-colors hover:bg-navy-800">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 inline">
            <path fillRule="evenodd" d="M1.5 6a2.25 2.25 0 0 1 2.25-2.25h16.5A2.25 2.25 0 0 1 22.5 6v12a2.25 2.25 0 0 1-2.25 2.25H3.75A2.25 2.25 0 0 1 1.5 18V6ZM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0 0 21 18v-1.94l-2.69-2.689a1.5 1.5 0 0 0-2.12 0l-.88.879.97.97a.75.75 0 1 1-1.06 1.06l-5.16-5.159a1.5 1.5 0 0 0-2.12 0L3 16.061Zm10.125-7.81a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Z" clipRule="evenodd" />
          </svg>
          <span className="ml-2 font-[poppins]">View Images</span>
        </button>

        <button
          onClick={() => (window.location.href = "/gallery/videos")}
          className="rounded-xl border border-warm-300 bg-white px-4 py-2.5 font-semibold text-navy-900 transition-colors hover:bg-warm-100"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 inline">
            <path d="M4.5 4.5a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h8.25a3 3 0 0 0 3-3v-9a3 3 0 0 0-3-3H4.5ZM19.94 18.75l-2.69-2.69V7.94l2.69-2.69c.944-.945 2.56-.276 2.56 1.06v11.38c0 1.336-1.616 2.005-2.56 1.06Z" />
          </svg>
          <span className="ml-2 font-[poppins]">View Videos</span>
        </button>
      </div>

      {/* Images */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewport={{ once: true }}
            className={`relative rounded-2xl border border-warm-200 bg-white p-3 shadow-subtle
              ${isTv ? "max-w-[40vw]" : "max-w-[90vw]"}
              2xl:max-w-[40vw] hover:scale-105 transition duration-1000 ease-in-out`}
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl transition duration-500 ease-in-out hover:aspect-square lg:aspect-[3/2]">
              <img
                src={item.image}
                alt={item.caption || "Gallery Image"}
                className="w-full h-full object-cover rounded-3xl"
              />
              <p className="absolute bottom-4 left-4 text-sm font-[lato] text-white bg-black/50 px-2 py-1 rounded z-30">
                {item.caption}
              </p>
            </div>

            <p className="mt-2 flex items-center justify-center gap-1 text-sm text-navy-700">
              {item.author}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 inline">
                <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
              </svg>

            </p>
          </motion.div>
        ))}
      </div>
      </main>
      <Footer />
    </div>
  );
};

export default Page;