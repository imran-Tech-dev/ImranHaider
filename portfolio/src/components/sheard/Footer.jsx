import { Code2, Mail, ArrowUp } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 pt-12 pb-6 px-6 md:px-16">

      <div className="max-w-6xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Imran<span className="text-green-600">.</span>
            </h2>

            <p className="text-gray-600 leading-7 mt-4">
              A passionate Front-End Developer creating modern,
              responsive and user-friendly web experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">

              <a href="#home" className="text-gray-600 hover:text-green-600 transition">
                Home
              </a>

              <a href="#about" className="text-gray-600 hover:text-green-600 transition">
                About
              </a>

              <a href="#skills" className="text-gray-600 hover:text-green-600 transition">
                Skills
              </a>

              <a href="#services" className="text-gray-600 hover:text-green-600 transition">
                Services
              </a>

              <a href="#projects" className="text-gray-600 hover:text-green-600 transition">
                Projects
              </a>

              <a href="#contact" className="text-gray-600 hover:text-green-600 transition">
                Contact
              </a>

            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-5">
              Get In Touch
            </h3>

            <div className="flex items-center gap-3 text-gray-600 mb-4">
              <Mail size={20} className="text-green-600" />

              <a href="mailto:Imran1232030@gmail.com"
                className="hover:text-green-600 transition">
                Imran1232030@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-3 text-gray-600">
              <Code2 size={20} className="text-green-600" />
              <span>Front-End Developer</span>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm text-center">
            © 2026 Imran Haider. All Rights Reserved.
          </p>

          <a
            href="#home"
            className="w-11 h-11 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center justify-center transition duration-300"
            aria-label="Back to top"
          >
            <ArrowUp size={22} />
          </a>

        </div>

      </div>

    </footer>
  );
};

export default Footer;