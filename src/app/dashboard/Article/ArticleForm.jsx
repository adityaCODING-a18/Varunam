// app/dashboard/Article/page.js

"use client";
export const dynamic = 'force-dynamic';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import axios from 'axios';
import Navbar from '../Component/Navbar';
import { useForm } from 'react-hook-form';

function ArticleForm() {
  const searchParams = useSearchParams();
  const author = searchParams.get('author');

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState("/black screen.jpg");

  const handlePhotoChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  };

  const onSubmit = async (data) => {
    if (!file) {
      alert("Please select an image.");
      return;
    }

    alert("Uploading your Article");
    setLoading(true);

    try {
      
      const formData = new FormData();
      formData.append("image", file);
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("author", author);

      await axios.post("/api/blogPost", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Article uploaded successfully!");
      setFile(null);
      setPreview("/black screen.jpg");
      setLoading(false);

    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
      setLoading(false);
    }
  };


  return (
    <>
      <p className="mx-auto mt-10 max-w-3xl px-4 text-center font-display text-2xl font-black text-navy-950 sm:text-3xl">
        From here you can post your article with the best explaination out there
      </p>
      <div className="mx-auto mt-8 flex max-w-4xl flex-col items-center justify-center px-4 pb-16">
        <form onSubmit={handleSubmit(onSubmit)} className="flex w-full flex-col items-center justify-center space-y-4 rounded-3xl border border-warm-200 bg-white p-5 shadow-card sm:p-8">
          {/* Image preview & upload */}
          <div className="flex flex-col items-center gap-5">
            <img
              src={preview}
              alt="Preview"
              className="w-[80vw] max-w-[600px] object-cover mt-4 rounded-2xl"
            />
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="w-full rounded-xl border border-warm-300 p-2 text-sm text-navy-800"
            />
          </div>

          {/* Title */}
          <input
            type="text"
            placeholder="Title"
            {...register("title", { required: true })}
            className="w-full rounded-xl border border-warm-300 p-3 text-navy-950 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-200 sm:w-4/5"
          />
          {errors.title && <span className="text-red-500">Title is required</span>}

          {/* Description */}
          <textarea
            placeholder="Description"
            {...register("description", { required: true })}
            className="min-h-56 w-full rounded-xl border border-warm-300 p-3 text-navy-950 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-200 sm:w-4/5"
          />
          {errors.description && <span className="text-red-500">Description is required</span>}

          {/* Submit button */}
          {!loading && (
            <button
              type="submit"
              className="rounded-xl border border-navy-950 bg-navy-900 px-6 py-3 font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
            >
              Upload
            </button>
          )}
        </form>
      </div>
    </>
  );
}

const Article = () => {
  return (
    <div id="main-container" className="min-h-screen overflow-x-hidden bg-warm-100 text-navy-950">
      <Navbar />
      <Suspense fallback={<p className="text-center mt-20">Loading...</p>}>
        <ArticleForm />
      </Suspense>
    </div>
  );
};

export default Article;
