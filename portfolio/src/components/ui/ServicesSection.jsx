import {
  Code2,
  Palette,
  MonitorSmartphone
} from "lucide-react";

const Services = () => {
  return (
    <section id="services" className="bg-white py-20 px-6 md:px-16">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-green-600 font-semibold tracking-widest mb-3">
            WHAT I OFFER
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            My <span className="text-green-600">Services</span>
          </h2>

          <p className="text-gray-600 mt-5 max-w-2xl mx-auto">
            I provide modern and professional web development
            services to help businesses grow online.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Web Development */}
          <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:border-green-500 hover:shadow-xl transition duration-300">

            <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mb-6">
              <Code2 size={34} className="text-green-600" strokeWidth={1.8} />
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Web Development
            </h3>

            <p className="text-gray-600 leading-7">
              I create modern, responsive and user-friendly websites
              using HTML, CSS, JavaScript and React.js.
            </p>

          </div>

          {/* Web Design */}
          <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:border-green-500 hover:shadow-xl transition duration-300">

            <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mb-6">
              <Palette size={34} className="text-green-600" strokeWidth={1.8} />
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Web Design
            </h3>

            <p className="text-gray-600 leading-7">
              I design clean, attractive and professional website
              layouts with a great user experience.
            </p>

          </div>

          {/* Responsive Design */}
          <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:border-green-500 hover:shadow-xl transition duration-300">

            <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mb-6">
              <MonitorSmartphone size={34} className="text-green-600" strokeWidth={1.8} />
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Responsive Design
            </h3>

            <p className="text-gray-600 leading-7">
              I make websites responsive for mobile phones,
              tablets and desktop screens.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Services;