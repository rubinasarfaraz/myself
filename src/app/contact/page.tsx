"use client";
import React from "react";
import Image from "next/image";

const Page = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-black to-purple-900 px-4">
      
      <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 max-w-md w-full text-center shadow-xl">

        {/* Image */}
        <div className="flex justify-center -mt-20 mb-4">
          <Image
            src="/coding.jpg"
            alt="Rubina Sarfraz"
            width={160}
            height={160}
            className="rounded-full border-4 border-white shadow-lg"
          />
        </div>

        {/* Text */}
        <h2 className="text-2xl font-bold text-white mb-2">
          Contact Me 🚀
        </h2>

        <p className="text-gray-300 mb-4">
          For AI Automation & Smart Solutions
        </p>

        <div className="text-purple-300 font-semibold">
          Rubina Sarfraz
        </div>

        <div className="text-sm text-yellow-400 mt-1">
          Staff Engineer — AI
        </div>
      </div>
    </div>
  );
};

export default Page;
