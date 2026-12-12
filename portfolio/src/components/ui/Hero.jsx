function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-white"
    >

      {/* Background Image */}
      <img
        src="/img/me.webp"
        alt="Imran Haider"
        className="absolute inset-0 w-full h-full object-cover object-[65%_center]"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-white via-white/95 via-45% to-green-950/20"></div>

      {/* Green Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-green-950/20 via-transparent to-white/10"></div>


      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full py-24">

        <div className="max-w-2xl">

          {/* Intro */}
          <p className="text-green-600 font-semibold text-lg mb-5 tracking-wide">
            HELLO, WELCOME TO MY PORTFOLIO
          </p>

          {/* Name */}
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
            Hi, I'm
            <br />

            <span className="text-green-600">
              Imran Haider
            </span>
          </h1>

          {/* Profession */}
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 mt-6">
            Front-End Developer
          </h2>

          {/* Description */}
          <p className="text-gray-600 text-base md:text-lg leading-8 mt-6 max-w-xl">
            I am a passionate Front-End Developer who loves creating
            modern, responsive and user-friendly websites. I work with
            HTML, CSS, JavaScript and React to build beautiful web
            experiences.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-9">

            <a
              href="#contact"
              className="bg-green-600 text-white px-9 py-3.5 rounded-full font-semibold shadow-lg shadow-green-600/20 hover:bg-green-700 hover:-translate-y-1 transition duration-300"
            >
              Hire Me
            </a>

            <a
              href="#projects"
              className="border-2 border-green-600 text-green-700 px-9 py-3.5 rounded-full font-semibold hover:bg-green-600 hover:text-white transition duration-300"
            >
              View Projects
            </a>

          </div>

          {/* Bottom Text */}
          <div className="mt-12 flex items-center gap-3">


            

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;