import { useState } from 'react';

export default function DetailImages({ images = [] }) {
  const [mainImg, setMainImg] = useState(images[0]);

  return (
    <div className="mb-6">
      <div className="w-full h-72 rounded-xl overflow-hidden shadow-md bg-gray-200">
        <img
          src={mainImg}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Thumbnail */}
      <div className="flex gap-3 mt-3 overflow-x-auto py-1">
        {images.map((img, i) => (
          <div
            key={i}
            className={`w-24 h-24 rounded-lg overflow-hidden cursor-pointer border 
            ${img === mainImg ? 'ring-2 ring-teal-500' : 'border-gray-300'}`}
            onClick={() => setMainImg(img)}
          >
            <img
              src={img}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
