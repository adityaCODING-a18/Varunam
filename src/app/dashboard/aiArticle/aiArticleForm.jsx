"use client";
export const dynamic = 'force-dynamic';

import React, { useState, useRef } from 'react'
import Navbar from '../Component/Navbar'
import { useForm } from 'react-hook-form';
import { FaSearch } from "react-icons/fa";
import axios from 'axios';
import { useSearchParams } from 'next/navigation';

const AiArticleForm = () => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [topics, setTopics] = useState([]);
  const [article, setArticle] = useState({});
  const [isgenerated, setIsgenerated] = useState(false);
  const [primeLoading, setPrimeLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const primeLoader = useRef(null);
  const banner = useRef(null);

  const searchParams = useSearchParams();
  const author = searchParams.get('author');

  const onSubmit = async (kwords) => {
    setIsLoading(true);
    try {
      const prompt = `You are an expert content strategist and SEO researcher.
Your task is to generate highly specific, deeply insightful, non-obvious hook-style content titles related to the keyword "${kwords.keyword}".

Go three layers deeper than surface-level or introductory content.
Avoid broad, generic, or repetitive topics.

Focus on fresh intersections, emerging debates, and contrarian or underexplored frameworks within or around the keyword.

Each title must sound like a compelling, standalone article idea that would intrigue experts and serious readers.

Titles should feel like what a top-tier science, tech, or thought-leadership publication (e.g., Nautilus, Wired, Aeon, Quanta, or Noēma) would publish.

Formatting requirement:

Return the output as a valid JavaScript array of strings.

Each title should be wrapped in double quotes.

Do not include any numbering, explanations, or extra text.`;

      await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      }).then(res => res.json()).then(data => {
        const output = data.choices[0].message.content;
        try {
          const parsedTopics = JSON.parse(output);
          setTopics(parsedTopics);
        } catch {
          console.error("Failed to parse topics. Response:", output);
          setTopics([]);
        }
        setValue("keyword", "");
      });
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 3000);
  };

  const base64ToFile = async (base64, filename) => {
    const res = await fetch(base64);
    const blob = await res.blob();
    return new File([blob], filename, { type: blob.type });
  };


  const generateArticleImage = async (title) => {
    try {
      const prompt = `Create a visually captivating and thematically relevant image that encapsulates the essence of the article titled: "${title}". The image should be designed to engage readers and complement the article's content effectively.`;
      const response = await fetch("/api/imagegenerator", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          Prompt: prompt
        })
      });
      const url = await response.json();

      const imageBase64 = "data:image/png;base64," + url.image_url;

      const imageFile = await base64ToFile(imageBase64, "article.png");

      setArticle(prev => ({
        ...prev,
        image: imageBase64,
      }));

      setFile(imageFile);


    } catch (err) {
      console.error(err);
    }
  }

  const generateArticle = async (topic) => {
    setPrimeLoading(true);
    setTimeout(() => {
      primeLoader.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 300);
    const prompt = `Write a deeply informative and engaging article on the topic: "${topic}".

Use simple, natural, and easy-to-understand English while keeping the content rich in knowledge, accuracy, and depth.
Begin directly with the main subject — no introductions, no calls to action — just dive straight into clear, well-structured explanations.

Focus on these points:

Explain key ideas and facts with precision and logic.

Use real-world examples, comparisons, or analogies to make complex ideas easy to grasp.

Keep sentences concise and transitions smooth, so the text flows naturally.

Maintain a neutral, factual, and professional tone — no opinions or fluff.

Make the reading experience enjoyable and vivid, using clarity and rhythm to hold attention.

At the end, include a short, insightful summary that neatly wraps up the core ideas — no repetition, just a clean, satisfying conclusion.

The final result should feel like it was written by a world-class expert who can teach complex topics in plain, fascinating language — direct, deep, and fun to read.`;

    // Logic to generate article based on the topic aka Api call has been done here
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();

      setIsgenerated(true);
      setArticle(prev => ({
        ...prev,
        title: topic,
        content: data.choices?.[0]?.message?.content || "No response",
      }));

      await generateArticleImage(topic);
      console.log("✨ Generated Article Successfully");

    } finally {
      setPrimeLoading(false);
    }
  }

  const uploadArticle = async () => {
    if (!file) return alert("Please select an image");

    setLoading(true);
    alert("Uploading your article");

    try {
      const formData = new FormData();
      formData.append("image", file);
      formData.append("title", article.title);
      formData.append("description", article.content);
      formData.append("author", author);

      await axios.post("/api/blogPost", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Article uploaded successfully!");
      setLoading(false);
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
      setLoading(false);
    }

  }

  return (
    <div className='min-h-screen overflow-x-hidden bg-warm-100 text-navy-950'>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">Writing assistant</p>
        <h1 className="mt-2 font-display text-2xl font-black text-navy-950 sm:text-3xl">Create an article with AI</h1>
      </div>
      <div className="flex flex-col items-center justify-center">
        <form onSubmit={handleSubmit(onSubmit)} className="flex w-full flex-col items-center justify-center space-y-4 rounded-3xl border border-warm-200 bg-white p-5 shadow-card sm:p-8">
          <div className="flex flex-col items-center gap-5">
            <label className="self-start text-sm leading-relaxed text-navy-700">Enter a topic keyword and Varunam’s AI will suggest article ideas.</label>
            <div>
              <FaSearch className='inline mr-2' />
              <input
                type="text"
                placeholder="type your keyword here..."
                {...register("keyword", { required: true })}
                className="w-full rounded-xl border border-warm-300 p-3 text-navy-950 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-200 sm:w-[min(60vw,36rem)]"
              />
            </div>
            {errors.keyword && <span className="text-red-500">Keyword is required</span>}
            {/* ⚡ Cyber Glow AI Thinking Animation */}
            {isLoading && (
              <div className="relative flex flex-col items-center justify-center mt-8 space-y-4">

                {/* Moving gradient background glow */}
                <div className="absolute w-40 h-40 bg-gradient-to-r from-gold-200 via-gold-500 to-navy-700
                    rounded-full blur-3xl opacity-60 animate-[spin_6s_linear_infinite]"></div>

                {/* Core AI pulse */}
                <div className="relative flex items-center justify-center">
                  <div className="absolute w-16 h-16 bg-gold-300 rounded-full opacity-70 blur-sm animate-ping"></div>
                  <div className="relative w-10 h-10 bg-gradient-to-r from-gold-600 to-gold-300
                      rounded-full shadow-brass-glow animate-pulse"></div>
                </div>

                {/* Typing dots (AI processing effect) */}
                <div className="flex space-x-2 mt-3">
                  <div className="w-3 h-3 bg-gold-300 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-3 h-3 bg-gold-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-3 h-3 bg-navy-700 rounded-full animate-bounce"></div>
                </div>

                {/* Text below */}
                <p className="text-navy-800 font-semibold tracking-wide animate-pulse">
                  ⚡ Varunam’s AI is decoding your keyword...
                </p>
              </div>
            )}
          </div>
        </form>

        {/* 👇 Show Generated Topics (Responsive) */}
        <div className="mt-10 w-[90vw] sm:w-[80vw] max-w-3xl px-2">
          {topics.length > 0 && (
            <>
              <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center text-navy-900">
                Generated Article Ideas ✨
              </h2>

              <ul className="list-disc list-inside space-y-3">
                {topics.map((topic, index) => (
                  <li
                    key={index}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between 
                       text-navy-800 bg-white p-3 rounded-xl border border-warm-200 shadow-subtle
                       hover:shadow-lg transition-all duration-300"
                  >
                    {/* Topic text */}
                    <span className="mb-2 sm:mb-0 sm:mr-3 text-sm sm:text-base break-words">
                      {topic}
                    </span>

                    {/* Buttons section */}
                    <div className="flex flex-wrap gap-2 justify-end">
                      <button
                        onClick={() => generateArticle(topic)}
                        className="text-xs sm:text-sm bg-navy-900 hover:bg-navy-800 text-white
                           px-3 py-2 rounded-lg transition"
                      >
                        Generate ✨
                      </button>

                      <button
                        onClick={() => copyToClipboard(topic, index)}
                        className="text-xs sm:text-sm bg-navy-900 hover:bg-navy-800 text-white
                           px-3 py-2 rounded-lg transition"
                      >
                        {copiedIndex === index ? "Copied!" : "Copy"}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {/* ⚡ Cyber Glow AI Thinking Animation */}
        {primeLoading && (
          <div ref={primeLoader} className="relative flex flex-col items-center justify-center mt-20 space-y-4">

            {/* Moving gradient background glow */}
            <div className="absolute w-40 h-40 bg-gradient-to-r from-gold-200 via-gold-500 to-navy-700
                    rounded-full blur-3xl opacity-60 animate-[spin_6s_linear_infinite]"></div>

            {/* Core AI pulse */}
            <div className="relative flex items-center justify-center">
              <div className="absolute w-16 h-16 bg-gold-300 rounded-full opacity-70 blur-sm animate-ping"></div>
              <div className="relative w-10 h-10 bg-gradient-to-r from-gold-600 to-gold-300
                      rounded-full shadow-brass-glow animate-pulse"></div>
            </div>

            {/* Typing dots (AI processing effect) */}
            <div className="flex space-x-2 mt-3">
              <div className="w-3 h-3 bg-gold-300 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              <div className="w-3 h-3 bg-gold-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-3 h-3 bg-navy-700 rounded-full animate-bounce"></div>
            </div>

            {/* Text below */}
            <p className="text-navy-800 font-semibold tracking-wide animate-pulse">
              ⚡ Varunam’s AI is Generating your Legendary Article...
            </p>
          </div>
        )}

        <hr className="m-5 h-px w-full border-0 bg-warm-300" />

        {/* 👇 Show Generated Article */}
        {isgenerated && !primeLoading && (
          <div className="mt-40 w-[90vw] sm:w-[80vw] max-w-3xl px-2 mb-10">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center text-navy-900">
              {article.title}
            </h2>
            {/* Ai Generated Article Banner */}
            {article.image && (
              <div className="relative w-full h-80 mb-8 overflow-hidden rounded-xl shadow-lg group">
                <img
                  loading="lazy"
                  ref={banner}
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Optional gradient overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent"></div>

                {/* Optional text overlay (you can remove this if not needed) */}
                <div className="absolute bottom-4 left-4 text-white drop-shadow-lg">
                  <h2 className="text-lg font-semibold">{article.title}</h2>
                </div>
              </div>
            )}

            <div className="rounded-2xl border border-warm-200 bg-white p-5 text-navy-800 shadow-subtle whitespace-pre-line">
              {article.content}
            </div>
          </div>
        )}

        {/* ⚡ Cyber Glow AI Thinking Animation */}
        {loading && (
          <div className="relative flex flex-col items-center justify-center mt-2 space-y-4">

            {/* Moving gradient background glow */}
            <div className="absolute w-40 h-40 bg-gradient-to-r from-gold-200 via-gold-500 to-navy-700
                    rounded-full blur-3xl opacity-60 animate-[spin_6s_linear_infinite]"></div>

            {/* Core AI pulse */}
            <div className="relative flex items-center justify-center">
              <div className="absolute w-16 h-16 bg-gold-300 rounded-full opacity-70 blur-sm animate-ping"></div>
              <div className="relative w-10 h-10 bg-gradient-to-r from-gold-600 to-gold-300
                      rounded-full shadow-brass-glow animate-pulse"></div>
            </div>

            {/* Typing dots (AI processing effect) */}
            <div className="flex space-x-2 mt-3">
              <div className="w-3 h-3 bg-gold-300 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              <div className="w-3 h-3 bg-gold-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-3 h-3 bg-navy-700 rounded-full animate-bounce"></div>
            </div>

            {/* Text below */}
            <p className="text-navy-800 font-semibold tracking-wide animate-pulse">
              ⚡ Uploading your Article to Varunam...
            </p>
          </div>
        )}

        {!loading && (<button className="m-10 rounded-xl border border-navy-950 bg-navy-900 px-6 py-3 font-semibold text-white shadow-card transition hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2" onClick={() => uploadArticle()}>
          Upload
        </button>)}

      </div>
      </main>
    </div>
  )
}

export default AiArticleForm