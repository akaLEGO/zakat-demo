'use client';

import { useRouter } from 'next/navigation';
import { cows } from '../data/cows';

export default function QurbanPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#2A6041] text-white px-6 py-6">
        <button onClick={() => router.back()} className="mb-4">
          ← Back
        </button>
        <h1 className="text-2xl font-bold">Qurban 2025</h1>
      </div>

      {/* Cows List */}
      <div className="px-6 mt-6 space-y-4 pb-24">
        {cows.map((cow) => (
          <div key={cow.id} className="bg-white rounded-2xl overflow-hidden shadow-lg">
            <div className="h-48 bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
              <span className="text-8xl">{cow.image}</span>
            </div>
            
            <div className="p-6">
              <h3 className="font-bold text-xl mb-2">Cow {cow.cowNumber}</h3>
              <p className="text-gray-600 text-sm mb-4">
                {cow.location}, {cow.country}
              </p>
              
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-gray-600">
                  {cow.filledShares}/{cow.totalShares} shares filled
                </span>
                <span className="text-2xl font-bold text-[#2A6041]">
                  ฿{cow.pricePerShare}
                </span>
              </div>

              <button 
                onClick={() => {
                  alert('Qurban match feature - Coming in full version!');
                }}
                className="w-full bg-[#2A6041] text-white py-3 rounded-xl font-semibold"
              >
                Match This Cow
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Demo Badge */}
      <div className="fixed top-4 right-4 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full text-sm font-bold shadow-lg z-50">
        DEMO
      </div>
    </div>
  );
}