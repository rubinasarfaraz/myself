"use client";
import React from "react";
import Image from "next/image";

const Page = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-black to-indigo-900 px-4">

      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 max-w-md w-full text-center shadow-xl">

        {/* Image */}
        <div className="flex justify-center -mt-20 mb-4">
          <Image
            src="/download.jpg"
            alt="Rubina Sarfraz"
            width={160}
            height={160}
            className="rounded-full border-4 border-white shadow-lg"
          />
        </div>

        {/* Text */}
        <h2 className="text-2xl font-bold text-white mb-3">
          AI Student & Automation Learner 🚀
        </h2>

        <p className="text-gray-300 mb-4">
          I am a student of Artificial Intelligence, currently building my
          skills in AI automation and smart technologies.
        </p>

        <div className="text-purple-300 font-semibold">
          Rubina Sarfraz
        </div>

        <div className="text-yellow-400 text-sm mt-1">
          Aspiring AI Engineer
        </div>
      </div>
    </div>
  );
};

export default Page;
