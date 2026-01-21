"use client"
import { backgrounds } from "@/constants/svgs";
import { useState } from "react";

export default function SVGBackgrounds() {
  const [selected, setSelected] = useState(0);
  const [copied, setCopied] = useState(false);

//   const copySVG = () => {
//     const svgElement = document.querySelector('.preview-container svg');
//     const svgString = new XMLSerializer().serializeToString(svgElement);
//     navigator.clipboard.writeText(svgString);
//     setCopied(true);
//     setTimeout(() => setCopied(false), 2000);
//   };

  return (
    <div className="min-h-screen relative p-8">

      <h1 className="text-8xl text-[#0501D8] pb-18">
        SVG backgrounds.
      </h1>
      <div
            className="[&_svg]:w-full [&_svg]:h-full [&_svg]:block"
            dangerouslySetInnerHTML={{ __html: backgrounds[selected].svg }}
        />

      <div className="">
    
     
      <div className="py-16">
           
        <h2 className="text-5xl text-[#0501D8]">
            Explore our collections
        </h2>

        <p className="text-gray-500 mb-8">Click any background to preview, then copy the code</p>
      </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {backgrounds.map((bg, idx) => (
            <button
              key={idx}
              onClick={() => setSelected(idx)}
              className={`relative rounded-sm overflow-hidden max-h-100 transition-all group ${
                selected === idx && 'ring-2 ring-[#0501D8]'
              }`}
            >
              <div className="[&_svg]:w-full [&_svg]:h-full [&_svg]:block" dangerouslySetInnerHTML={{
            __html: bg.svg
          }}></div>
              <div className="absolute hidden group-hover:block bottom-0 left-0 right-0 uppercase bg-opacity-60 text-white px-3 py-2 text-sm ">
                {bg.name}
              </div>
               <div
              className="px-2 py-1 absolute top-4 right-4 text-[#0501D8] cursor-pointer hover:bg-blue-50 hidden group-hover:block bg-white rounded-sm transition-colors text-sm"
            >
              {copied ? 'Copied!' : 'Copy SVG'}
            </div>
            </button>
          ))}
        </div>

        {/* <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gray-800 px-6 py-4 flex justify-between items-center">
            <h2 className="text-xl font-semibold text-white">{backgrounds[selected].name}</h2>
           
          </div>
        </div> */}
      </div>
    </div>
  );
}