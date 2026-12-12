import { GraduationCap, BriefcaseBusiness, BookOpen } from "lucide-react";
import React from 'react'

function ResumeSection() {
  return (
    <section id="resume" className="bg-white py-20 px-6 md:px-16">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-green-600 font-semibold tracking-widest mb-3">
            MY JOURNEY
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            My <span className="text-green-600">Resume</span>
          </h2>

          <p className="text-gray-600 mt-5 max-w-2xl mx-auto">
            My educational background, and continuous learning journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap size={30} className="text-green-600" />
              <h3 className="text-2xl font-bold text-gray-900">
                Education
              </h3>
            </div>

            <div className="border-l-2 border-green-500 pl-6 space-y-8">

              {/* Matric */}
              <div className="relative">
                <div className="absolute -left-8.25 top-1 w-4 h-4 bg-green-600 rounded-full border-4 border-green-100"></div>

                <span className="text-green-600 font-semibold">
                  2023 - 2024
                </span>

                <h4 className="text-xl font-bold text-gray-900 mt-2">
                  Matriculation
                </h4>

                <p className="text-gray-600 mt-2">
                  Government High School Khatiyala
                </p>

                <p className="text-gray-500 mt-1">
                  Computer Science | 820 / 1200 Marks
                </p>
              </div>

              {/* Intermediate */}
              <div className="relative">
                <div className="absolute -left-8.25 top-1 w-4 h-4 bg-green-600 rounded-full border-4 border-green-100"></div>

                <span className="text-green-600 font-semibold">
                  Currently Studying
                </span>

                <h4 className="text-xl font-bold text-gray-900 mt-2">
                  Intermediate (ICS)
                </h4>

                <p className="text-gray-600 mt-2">
                  11th Passed | 12th Ongoing
                </p>
              </div>

              {/* Frontend Course */}
              <div className="relative">
                <div className="absolute -left-8.25 top-1 w-4 h-4 bg-green-600 rounded-full border-4 border-green-100"></div>

                <span className="text-green-600 font-semibold">
                  Completed
                </span>

                <h4 className="text-xl font-bold text-gray-900 mt-2">
                  Front-End Web Development
                </h4>

                <p className="text-gray-600 mt-2">
                  Royal College Mureedke
                </p>

                <p className="text-gray-500 mt-1">
                  HTML, CSS and Responsive Web Design
                </p>
              </div>

              {/* Full Stack */}
              <div className="relative">
                <div className="absolute -left-8.25 top-1 w-4 h-4 bg-green-600 rounded-full border-4 border-green-100"></div>

                <span className="text-green-600 font-semibold">
                  Currently Learning
                </span>

                <h4 className="text-xl font-bold text-gray-900 mt-2">
                  Full Stack Web Development
                </h4>

                <p className="text-gray-600 mt-2">
                  Ideoversity College, Arfa Karim Tower
                </p>
              </div>

            </div>
          </div>

          
          <div>
            

         

            {/* Learning */}
            <div className="mt-45 bg-green-50 rounded-2xl p-20">
              <BookOpen size={30} className="text-green-600 mb-4" />

              <h4 className="text-xl font-bold text-gray-900 mb-3">
                Continuous Learning
              </h4>

              <p className="text-gray-600 leading-7">
                I continuously improve my technical skills and
                explore modern technologies to become a better
                web developer.
              </p>
            </div>

          </div>

        </div>
      </div>

    </section>
  )
}

export default ResumeSection

