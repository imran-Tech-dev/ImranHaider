import React from 'react'

function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 px-6 md:px-16">

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>
          <p className="text-green-600 font-semibold uppercase tracking-widest mb-3">
            About Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Get To Know <span className="text-green-600">Me</span>
          </h2>

          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            Front-End Developer
          </h3>

          <p className="text-gray-600 leading-8 mb-5">
            I am a passionate Front-End Developer who enjoys creating
            modern, responsive, and user-friendly websites. I focus on
            writing clean code and building attractive web experiences.
          </p>

          <p className="text-gray-600 leading-8">
            I work with HTML, CSS, JavaScript, React.js, and Tailwind CSS.
            I am always learning new technologies and improving my
            development skills.
          </p>

          <button className="mt-8 bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition duration-300">
            More About Me
          </button>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <div className="w-72 h-80 md:w-80 md:h-96 rounded-2xl border-2 border-green-500 p-3">
            <img
              src="/img/me.webp"
              alt="About Me"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
        </div>

      </div>

    </section>
  )
}

export default AboutSection
