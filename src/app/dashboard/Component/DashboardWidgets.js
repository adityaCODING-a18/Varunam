"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import Image from "next/image";
import useDeviceType from "../../../../hooks/useDeviceType";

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
        <div className="overflow-x-hidden bg-warm-100 text-navy-950">

            <p className="mx-auto mt-8 max-w-7xl px-4 font-display text-2xl font-black text-navy-950 sm:px-6 lg:px-8">
                Latest Post 📸
            </p>

            {/* Images */}
            <div className="mx-auto mt-5 grid max-w-7xl gap-5 px-4 pb-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
                {data.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className={`relative overflow-hidden rounded-2xl border border-warm-200 bg-white p-3 shadow-subtle transition duration-300 hover:-translate-y-1 hover:shadow-card
              ${isTv ? "max-w-[40vw]" : "max-w-[90vw]"} w-full`}
                    >
                        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-navy-950 lg:aspect-[3/2]">
                            <Image
                                src={item.image}
                                alt={item.caption || "Gallery Image"}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                unoptimized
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
                {data.length === 0 && (
                    <p className="rounded-2xl border border-dashed border-warm-300 bg-white p-8 text-center text-sm text-navy-600 sm:col-span-2 lg:col-span-3">
                        No gallery posts are available yet.
                    </p>
                )}
            </div>
        </div>
    );
};

export default Page;