import React from 'react'

function Locate() {
  return (
    <div className="mt-16">
      {/* Google Maps Location */}

      <div className="text-center mb-8">
    <p className="text-green-600 font-semibold tracking-widest mb-3">
      MY LOCATION
    </p>

    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
      Find Me <span className="text-green-600">Here</span>
    </h2>

    <p className="text-gray-600 mt-3">
      Kuthiala Virkan, Muridke, Sheikhupura, Pakistan
    </p>
      </div>

      <div className="w-full h-87.5 md:h-112.5 rounded-2xl overflow-hidden border-2 border-green-500 shadow-lg">

    <iframe
      title="Kuthiala Virkan Location"
      src="https://maps.google.com/maps?q=31.81834,74.16644&t=p&z=14&output=embed"
      width="100%"
      height="100%"
      style={{ border: 0 }}
      loading="lazy"
      allowFullScreen
      referrerPolicy="no-referrer-when-downgrade"
    ></iframe>

      </div>

      <div className="text-center mt-5">
    <a
      href="https://www.google.com/maps?q=31.81834,74.16644"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-7 py-3 rounded-lg font-semibold transition duration-300"
    >
      Open Location in Google Maps
    </a>
      </div>
    </div>
  )
}

export default Locate
