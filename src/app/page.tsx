import React from 'react'
import Image  from 'next/image'
const page = () => {
  return (
    <div> {
   (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-black to-indigo-900">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 w-[90%] max-w-md text-center shadow-xl">

        {/* Image */}
        <div className="flex justify-center -mt-20 mb-4">
          <Image
            src="/Rubina Sarfraz.jpg"
            alt="Rubina Sarfraz"
            width={150}
            height={150}
            className="rounded-full border-4 border-white shadow-lg"
          />
        </div>

        {/* Text */}
        <h1 className="text-2xl font-bold text-white mb-2">
          Hey! I'm Rubina ✨
        </h1>

        <p className="text-gray-300 mb-4">
          Creative • Passionate • Tech Lover
        </p>

        <p className="text-sm text-purple-300">
          Staff Engineer — AI & Modern Web
        </p>
      </div>
    </div>
  )
};

export default Page;
</div>
  )
}

export default page