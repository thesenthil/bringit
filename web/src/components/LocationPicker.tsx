import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { MdMyLocation } from 'react-icons/Md';

const LocationPicker = () => {
  const [address, setAddress] = useState('Select Location');
  const [showModal, setShowModal] = useState(false);

  const simulateLocation = () => {
    setAddress('123, React Street, Webpack City...');
    setShowModal(false);
  };

  return (
    <div className="flex-col justify-center max-w-[200px] lg:max-w-[260px] w-full hidden sm:flex">
      <div 
        className="font-extrabold text-[18px] _text-default flex items-center cursor-pointer"
        onClick={() => setShowModal(true)}
      >
        <span className="truncate">{address !== 'Select Location' ? 'Delivery in 10 minutes' : 'Delivery in 10 minutes'}</span>
      </div>
      <div 
        className="text-[13px] _text-default truncate cursor-pointer hover:text-gray-600 transition flex items-center"
        onClick={() => setShowModal(true)}
      >
        <span>{address}</span>
        <FiChevronDown size={18} className="ml-1" />
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center">
          <div className="bg-white w-[90%] max-w-lg rounded-xl overflow-hidden shadow-2xl animate-fade-in-up">
            <div className="p-4 border-b flex justify-between items-center">
              <h2 className="font-bold text-lg">Select Delivery Location</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-black">Close</button>
            </div>
            
            {/* Google Maps iFrame Integration */}
            <div className="w-full h-[250px] bg-gray-100 relative">
              <iframe 
                width="100%" 
                height="100%" 
                frameBorder="0" 
                style={{ border: 0 }}
                src="https://maps.google.com/maps?q=Blinkit&t=&z=13&ie=UTF8&iwloc=&output=embed"
                allowFullScreen
              ></iframe>
              {/* Overlay pin to simulate picking a location */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-red-500 text-4xl -mt-10">📍</div>
              </div>
            </div>

            <div className="p-6">
              <button 
                onClick={simulateLocation}
                className="w-full flex items-center justify-center gap-2 bg-green-50 text-green-700 py-3 rounded-lg font-bold hover:bg-green-100 transition"
              >
                <MdMyLocation size={20} /> Use current location
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationPicker;
