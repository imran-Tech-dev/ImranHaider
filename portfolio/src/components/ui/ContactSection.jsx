import {
  Mail,
  Phone,
  MapPin,
  Send
} from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="bg-gray-50 py-20 px-6 md:px-16">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-green-600 font-semibold tracking-widest mb-3">
            GET IN TOUCH
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Contact <span className="text-green-600">Me</span>
          </h2>

          <p className="text-gray-600 mt-5 max-w-2xl mx-auto">
            Have a project in mind? Feel free to contact me.
            Let's work together and create something amazing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Let's Talk
            </h3>

            <p className="text-gray-600 leading-7 mb-8">
              I am always interested in discussing new projects,
              creative ideas and opportunities to work together.
            </p>

            {/* Email */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center">
                <Mail size={25} className="text-green-600" />
              </div>

              <div>
                <h4 className="font-semibold text-gray-900">Email</h4>
                <p className="text-gray-600">
                  Imran1232030@gmail.com
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center">
                <Phone size={25} className="text-green-600" />
              </div>

              <div>
                <h4 className="font-semibold text-gray-900">Phone</h4>
                <p className="text-gray-600">
                  +92 324 9047101
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center">
                <MapPin size={25} className="text-green-600" />
              </div>

              <div>
                <h4 className="font-semibold text-gray-900">Location</h4>
                <p className="text-gray-600">
                  Kuthiyala Virkan , Tehsil Muridke & District Shiekhupura, Punjab, Pakistan
                </p>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">

            <form>

              <div className="mb-5">
                <label className="block text-gray-800 font-semibold mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-green-600 transition"
                />
              </div>

              <div className="mb-5">
                <label className="block text-gray-800 font-semibold mb-2">
                  Your Email
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-green-600 transition"
                />
              </div>

              <div className="mb-5">
                <label className="block text-gray-800 font-semibold mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="Enter subject"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-green-600 transition"
                />
              </div>

              <div className="mb-6">
                <label className="block text-gray-800 font-semibold mb-2">
                  Your Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-green-600 transition resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition duration-300"
              >
                Send Message
                <Send size={18} />
              </button>

            </form>

          </div>

        </div>
      </div>

    </section>
  );
};

export default Contact;