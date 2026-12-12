import React from 'react'

function SkillsSection() {
  return (
    <section id="skills" className="bg-gray-50 py-20 px-6 md:px-16">

      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-green-600 font-semibold mb-3">
            MY SKILLS
          </p>

          <h2 className="text-4xl font-bold text-gray-900">
            My Technical <span className="text-green-600">Skills</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* HTML */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex justify-between mb-3">
              <h3 className="font-semibold">HTML5</h3>
              <span className="text-green-600">98%</span>
            </div>
            <div className="w-full bg-gray-200 h-3 rounded-full">
              <div className="bg-green-600 h-3 rounded-full w-[98%]"></div>
            </div>
          </div>

          {/* CSS */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex justify-between mb-3">
              <h3 className="font-semibold">CSS3</h3>
              <span className="text-green-600">95%</span>
            </div>
            <div className="w-full bg-gray-200 h-3 rounded-full">
              <div className="bg-green-600 h-3 rounded-full w-[95%]"></div>
            </div>
          </div>

          {/* JavaScript */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex justify-between mb-3">
              <h3 className="font-semibold">JavaScript</h3>
              <span className="text-green-600">85%</span>
            </div>
            <div className="w-full bg-gray-200 h-3 rounded-full">
              <div className="bg-green-600 h-3 rounded-full w-[85%]"></div>
            </div>
          </div>

          {/* React */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex justify-between mb-3">
              <h3 className="font-semibold">React.js</h3>
              <span className="text-green-600">80%</span>
            </div>
            <div className="w-full bg-gray-200 h-3 rounded-full">
              <div className="bg-green-600 h-3 rounded-full w-[80%]"></div>
            </div>
          </div>

        </div>
      </div>

    </section>
  )
}

export default SkillsSection
