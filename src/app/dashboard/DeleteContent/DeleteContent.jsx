"use client";
import React from 'react';
import { useState } from 'react';
import Navbar from '../Component/Navbar';
import { useForm } from 'react-hook-form';
import axios from 'axios';

const DeleteContent = () => {

  // Form to select content type
  const { register, handleSubmit, watch } = useForm();
  const [isSelected, setIsSelected] = useState(false);

  // Form for Query parameter input
  const {
    register: registerQuery,
    handleSubmit: handleQuerySubmit,
    setValue,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    setIsSelected(true);
    console.log(data.content_type);
  }

  const onQuerySubmit = async (data) => {
    if (isSelected) {
      if (watch("content_type") === "image") {
        alert('Deleting Image with caption: ' + data.query);
        try {
          const response = await axios.delete('/api/ImageDelete', {
            data: {
              content_type: 'image',
              query: data.query
            }
          });
          console.log('Delete Response:', response.data);
          alert('Content deleted successfully! Now you leave this page.');
        } catch (error) {
          console.error('Error deleting content:', error);
          alert('Failed to delete content.');
        }
      }
      else if (watch("content_type") === "video") {
        try {
          const response = await axios.delete('/api/VideoDelete', {
            data: {
              content_type: 'video',
              query: data.query
            }
          });
          console.log('Delete Response:', response.data);
          alert('Content deleted successfully! Now you leave this page.');
        } catch (error) {
          console.error('Error deleting content:', error);
          alert('Failed to delete content.');
        }
      }
      else if (watch("content_type") === "article") {
        try {
          const response = await axios.delete('/api/blogDelete', {
            data: {
              content_type: 'article',
              query: data.query
            }
          });
          console.log('Delete Response:', response.data);
          alert('Content deleted successfully! Now you leave this page.');
        } catch (error) {
          console.error('Error deleting content:', error);
          alert('Failed to delete content.');
        }
      }
    }
  };

  // watch correct field name
  const selectedType = watch("content_type");

  return (
    <div className="min-h-screen overflow-x-hidden bg-warm-100 text-navy-950">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="rounded-3xl border border-warm-200 bg-white p-6 shadow-card sm:p-8">
        <h1 className="font-display text-2xl font-black text-navy-950 sm:text-3xl">Manage published content</h1>
        <p className="mt-2 text-sm leading-relaxed text-navy-700">Choose an item type, then provide its caption or title to locate it.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
          <label htmlFor="content_type">Select your content type:&nbsp;</label>
          <select
            id="content_type"
            {...register("content_type", { required: true })}
            className="mt-2 w-full rounded-xl border border-warm-300 bg-white p-3 text-navy-950 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-200"
          >
            <option value="">-- Select your content type --</option>
            <option value="image">Image</option>
            <option value="video">Video</option>
            <option value="article">Article</option>
          </select>

          {!isSelected && (<input
            type="submit"
            value="Submit"
            className="cursor-pointer rounded-xl border border-navy-950 bg-navy-900 px-5 py-3 font-semibold text-white transition-colors hover:bg-navy-800"
          />)}
          </div>
        </form>
      </div>

      <section className="mt-6 rounded-2xl border border-warm-200 bg-white p-6">
      <h2 className="text-xl font-bold text-navy-950">Instructions</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-navy-700">
        <li>Make sure you have selected the correct content type.</li>
        <li>Remember that if your deleting Image or Video then type caption in query parameter or if deleting an Article then type title of that article in query parameter.</li>
      </ul>
      <p></p>

      <form onSubmit={handleQuerySubmit(onQuerySubmit)} className="mt-5 flex flex-col items-start gap-4 sm:flex-row">
        <div className="flex flex-col items-center gap-5">
          <input
            type="text"
            placeholder="type your query of caption or title here..."
            {...registerQuery("query", { required: true })}
            className="w-full rounded-xl border border-warm-300 p-3 text-navy-950 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-200 sm:w-[min(60vw,36rem)]"
          />
        </div>
        <button type="submit" className="rounded-xl border border-navy-950 bg-navy-900 px-5 py-3 font-semibold text-white transition-colors hover:bg-navy-800">Find content</button>
      </form>
      </section>
      </main>
    </div>
  );
};

export default DeleteContent;
