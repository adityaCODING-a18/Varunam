'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '../Component/Navbar';
import { useForm } from 'react-hook-form';
import axios from 'axios';


const Page = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [author, setAuthor] = useState("anonymous");
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [preview, setPreview] = useState('/black screen.jpg');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const searchParams = new URLSearchParams(window.location.search);
      const authorParam = searchParams.get("author");
      if (authorParam) {
        setAuthor(authorParam);
      }
    }
  }, []);

  const handleVideoChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    setVideoFile(selectedFile);  // store in correct state
    setPreview(URL.createObjectURL(selectedFile));
  };


  useEffect(() => {
    return () => {
      if (preview && preview !== '/black screen.jpg') {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const onSubmit = async (data) => {
    if (!videoFile) {
      alert('Please select a video file.');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("video", videoFile);
      formData.append("caption", data.caption);
      formData.append("author", author);

      await axios.post("/api/VideoPost", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert('Video uploaded successfully!');
      setVideoFile(null);
      setPreview('/black screen.jpg');
      setLoading(false);
    } catch (err) {
      console.error(err);
      alert('Something went wrong!');
      setLoading(false);
    }
  };



  return (
    <div className="min-h-screen overflow-x-hidden bg-warm-100 px-4 text-navy-950">
      <Navbar />

      <main className="mx-auto max-w-7xl py-10 sm:py-14">
      <h1 className="text-center font-display text-2xl font-black text-navy-950 sm:text-3xl">
        From here you can post your video to our gallery
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mx-auto mt-8 flex max-w-3xl flex-col items-center gap-5 rounded-3xl border border-warm-200 bg-white p-5 shadow-card sm:p-8"
      >
        {/* Video Preview & Upload */}
        <div className="flex flex-col items-center gap-5">
          <video
            controls
            src={preview}
            className="w-full rounded-xl border border-warm-300 p-2"
          />
          <input
            type="file"
            accept="video/*"
            onChange={handleVideoChange}
            className="w-full rounded-xl border border-warm-300 p-2 text-sm text-navy-800"
          />
        </div>

        {/* Caption Input */}
        <div className="flex flex-col items-center gap-5">
          <input
            type="text"
            placeholder="Caption"
            {...register('caption', { required: true })}
            className="min-h-24 w-full rounded-xl border border-warm-300 p-3 text-navy-950 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-200"
          />
          {errors.caption && (
            <p className="text-red-500 text-sm">Caption is required</p>
          )}
        </div>

        {/* Upload Button */}
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl border border-navy-950 bg-navy-900 px-6 py-3 font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Uploading...' : 'Upload'}
        </button>
      </form>
      </main>
    </div>
  );
};

export default Page;
