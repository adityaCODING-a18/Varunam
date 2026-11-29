  "use client"
  import React from 'react'
  import axios from 'axios'
  import { useRouter } from 'next/navigation'
  import { useForm } from 'react-hook-form'
  import { zodResolver } from '@hookform/resolvers/zod'
  import { signUpSchema } from '../../../schemas/signUpSchema'
  import { useState } from 'react'
  import Navbar from "../../Component/Navbar"

  const SignUpPage = () => {

    const {
      register,
      handleSubmit,
      setValue,
      formState: { errors },
    } = useForm({ resolver: zodResolver(signUpSchema) });

    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [preview, setPreview] = useState("/defaultImage.webp");

    const handleImageChange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = () => {
          setPreview(reader.result);
          setValue("avatar", reader.result);
        }
        reader.readAsDataURL(file);
      }
    };

    const onSubmit = async (data) => {

      console.log(data);

      if (data.signUpAs == "teamMember") {
        const ask = prompt("Enter your team name: ");
        if (ask == "developerlegacy") {
          alert("You are registering as a Team Member of Varunam for Victory.");
        } else {
          data.signUpAs = "student";
          alert("You are registering as a Student of Varunam for Victory.");
        }
      }

      alert("Registering you to Our Institute");
      setLoading(true);
      await axios
        .post("/api/signUp", {
          username: data.username,
          fullname: data.fullname,
          email: data.email,
          standard: data.standard,
          avatar: data.avatar,
          signUpAs: data.signUpAs
        }, { headers: { "Content-Type": "application/json" } })
        .then(() => {
          alert("Congrats! You are registered successfully");
          router.push("/auth/signin");
        })
        .catch((error) => {
          alert("Registeration failed!");
          console.log(error);
        })
        .finally(() => {
          setLoading(false);
        });
    }


    return (
      <>
        <div className="min-h-screen bg-warm-100">
          <Navbar />
          <main className="flex items-center justify-center bg-gradient-to-br from-warm-100 via-warm-50 to-gold-50 p-4 py-10">
          <div className="flex w-full max-w-2xl flex-col gap-6 rounded-3xl border border-warm-200 bg-white p-6 shadow-elevated sm:p-10">

            {/* Logo */}
            <div className="flex justify-center">
              <img
                src="/signin logo.png"
                alt="Varunam Logo"
                className="w-52 sm:w-60"
              />
            </div>

            {/* Title */}
            <h1 className="text-center font-display text-2xl font-black text-navy-950 sm:text-3xl">
              Register Your Account on Varunam
            </h1>

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">

              {/* Profile Picture Upload */}
              <div className="flex flex-col items-center gap-3">
                <img
                  src={preview}
                  alt="User Preview"
                  className="h-28 w-28 rounded-full border-4 border-gold-400 object-cover shadow-card"
                />
                <label className="text-sm font-semibold text-navy-800">
                  Upload Your Display Picture:
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="rounded-lg border border-warm-300 p-2 text-sm text-navy-950 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-200"
                />
                <p className="text-red-500 text-sm">{errors.avatar?.message}</p>
              </div>

              {/* Input Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Username */}
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold text-navy-800">Username</label>
                  <input
                    type="text"
                    {...register("username")}
                    className="rounded-lg border border-warm-300 p-2 text-navy-950 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-200"
                  />
                  <p className="text-red-500 text-xs">{errors.username?.message}</p>
                </div>

                {/* Fullname */}
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold text-navy-800">Full Name</label>
                  <input
                    type="text"
                    {...register("fullname")}
                    className="rounded-lg border border-warm-300 p-2 text-navy-950 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-200"
                  />
                  <p className="text-red-500 text-xs">{errors.fullname?.message}</p>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold text-navy-800">Email</label>
                  <input
                    type="email"
                    {...register("email")}
                    className="rounded-lg border border-warm-300 p-2 text-navy-950 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-200"
                  />
                  <p className="text-red-500 text-xs">{errors.email?.message}</p>
                </div>

                {/* Standard */}
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold text-navy-800">Standard</label>
                  <input
                    type="number"
                    {...register("standard")}
                    className="rounded-lg border border-warm-300 p-2 text-navy-950 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-200"
                  />
                  <p className="text-xs text-navy-600">
                    If you are a team member, enter any class between 6 to 12.
                    It will not be saved.
                  </p>
                  <p className="text-red-500 text-xs">{errors.standard?.message}</p>
                </div>

                {/* Signup As */}
                <div className="flex flex-col gap-1 sm:col-span-2">
                  <label className="text-sm font-semibold text-navy-800">Sign Up As</label>
                  <select
                    defaultValue="student"
                    {...register("signUpAs")}
                    className="rounded-lg border border-warm-300 p-2 text-navy-950 outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-200"
                  >
                    <option value="student">Student</option>
                    <option value="teamMember">Team Member</option>
                  </select>
                </div>
              </div>

              {/* Submit Button */}
              {!loading && (
                <button
                  type="submit"
                  className="rounded-xl border border-navy-950 bg-navy-900 px-4 py-3 font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
                >
                  Register
                </button>
              )}
            </form>
          </div>
          </main>
        </div>
      </>

    )
  }

  export default SignUpPage
