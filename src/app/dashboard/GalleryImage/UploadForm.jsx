"use client";
export const dynamic = 'force-dynamic';

import Navbar from "../Component/Navbar";
import React, { useState, Suspense } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useSearchParams } from "next/navigation";


const GalleryForm = () => {
  const { register, handleSubmit, setValue, formState: { errors } } = useForm();
  const searchParams = useSearchParams();
  const author = searchParams.get("author");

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
    if (!file) return alert("Please select an image");

    setLoading(true);
    alert("Uploading your image");

    try {
      const formData = new FormData();
      formData.append("image", file);
      formData.append("caption", data.caption);
      formData.append("author", author);

      await axios.post("/api/ImagePost", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Image uploaded successfully!");
      setLoading(false);
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
      setLoading(false);
    }
  };



  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mx-auto mt-8 flex max-w-3xl flex-col items-center gap-5 rounded-3xl border border-warm-200 bg-white p-5 shadow-card sm:p-8">
      <div className="flex flex-col items-center gap-5">
        <img src={preview} alt="Preview" className="w-64 h-96 object-cover mt-4 rounded-2xl" />
        <input
          type="file"
          accept="image/*"
          onChange={handlePhotoChange}
          className="w-full rounded-xl border border-warm-300 p-2 text-sm text-navy-800"
        />
      </div>
      <div className="flex flex-col items-center gap-5">
        <input
          type="text"
          placeholder="Caption"
          {...register("caption")}
          className="min-h-24 w-full rounded-xl border border-warm-300 p-3 text-navy-950 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-200"
        />
      </div>
      {!loading && (
        <button type="submit" className="rounded-xl border border-navy-950 bg-navy-900 px-6 py-3 font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2">
          Upload
        </button>
      )}
    </form>
  );
};

const Page = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-warm-100 px-4 text-navy-950">
      <Navbar />
      <main className="mx-auto max-w-7xl py-10 sm:py-14">
      <h1 className="text-center font-display text-2xl font-black text-navy-950 sm:text-3xl">Share a moment with the gallery</h1>
      <Suspense fallback={<p className="text-center">Loading form...</p>}>
        <GalleryForm />
      </Suspense>
      </main>
    </div>
  );
};

export default Page;