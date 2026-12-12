import { ExternalLink, GitBranch, Code2,} from "lucide-react";
import {Link} from 'react-router-dom'


import React from 'react'

function ProjectsSection() {
  return (
    <section id="projects" className="bg-gray-50 py-20 px-6 md:px-16">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-green-600 font-semibold tracking-widest mb-3">
            MY PORTFOLIO
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Recent <span className="text-green-600">Projects</span>
          </h2>

          <p className="text-gray-600 mt-5 max-w-2xl mx-auto">
            Here are some of my recent projects where I showcase
            my creativity, development skills and experience.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Project 1 */}
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition duration-300">

            <div className="h-52 flex items-center justify-center">
              <img src="/img/genai.webp" alt="Project 1" className="w-full h-full object-cover" />
            </div>

            <div className="p-6">

              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Generative AI Insider
              </h3>

              <p className="text-gray-600 leading-7 mb-5">
                A modern platform for exploring Generative AI, AI tools, coding assistants and productivity guides.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">HTML</span>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"> CSS</span>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">JavaScript</span>
              </div>

              <div className="flex gap-4">
                <Link to="https://imran-tech-dev.github.io/genai-insider/index.html" className="flex items-center gap-2 text-green-600 font-semibold hover:text-green-800">
                  <ExternalLink size={18} /> Live Demo
                </Link>

                
              </div>

            </div>
          </div>

          {/* Project 2 */}
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition duration-300">

            <div className="h-52 bg-green-100 flex items-center justify-center">
              <Code2 size={65} className="text-green-600" strokeWidth={1.5} />
            </div>

            <div className="p-6">

              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Business Website
              </h3>

              <p className="text-gray-600 leading-7 mb-5">
                A professional business website with a clean layout,
                attractive design and responsive user interface.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">HTML</span>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">CSS</span>
              </div>

              <div className="flex gap-4">
                <Link to="https://imran-tech-dev.github.io/business-website/" className="flex items-center gap-2 text-green-600 font-semibold hover:text-green-800">
                  <ExternalLink size={18} /> Live Demo
                </Link>

                <a href="#" className="flex items-center gap-2 text-gray-700 font-semibold hover:text-green-600">
                  <GitBranch size={18} /> Source Code
                </a>
              </div>

            </div>
          </div>

          {/* Project 3 */}
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition duration-300">

            <div className="h-52 bg-green-100 flex items-center justify-center">
              <Code2 size={65} className="text-green-600" strokeWidth={1.5} />
            </div>

            <div className="p-6">

              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Landing Page
              </h3>

              <p className="text-gray-600 leading-7 mb-5">
                A stylish landing page designed to present products
                and services with a simple and engaging layout.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">JavaScript</span>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">Tailwind CSS</span>
              </div>

              <div className="flex gap-4">
                <a href="#" className="flex items-center gap-2 text-green-600 font-semibold hover:text-green-800">
                  <ExternalLink size={18} /> Live Demo
                </a>

                <a href="#" className="flex items-center gap-2 text-gray-700 font-semibold hover:text-green-600">
                  <GitBranch size={18} /> Source Code
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>

    </section>
  )
}

export default ProjectsSection
