'use client';

import Link from 'next/link';
import { Send, Heart } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2A6041] to-[#1a4028] text-white">
      {/* Header */}
      <div className="px-6 py-8">
        <h1 className="text-3xl font-bold mb-2">Zakat.solutions</h1>
        <p className="text-white/80">Modern giving. Timeless faith.</p>
      </div>

      {/* Balance Card */}
      <div className="px-6 mt-8">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
          <p className="text-sm opacity-90">Demo Balance</p>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-4xl font-bold">$1,250</span>
            <span className="text-lg opacity-80">USDC</span>
          </div>
        </div>
      </div>

      {/* Action Cards */}
      <div className="px-6 mt-8 space-y-4 pb-24">
        {/* Send Zakat */}
        <Link href="/send" className="block">
          <div className="bg-white rounded-2xl p-6 shadow-lg active:scale-95 transition-transform">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-full bg-[#C8E6C9] flex items-center justify-center flex-shrink-0">
                <Send className="w-7 h-7 text-[#2A6041]" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-900">Send Zakat</h2>
                <p className="text-gray-600 mt-1">Direct to those in need</p>
                <div className="mt-3">
                  <span className="text-2xl font-bold text-[#2A6041]">3</span>
                  <span className="text-sm text-gray-500 ml-2">verified recipients</span>
                </div>
              </div>
            </div>
          </div>
        </Link>

        {/* Qurban */}
        <Link href="/qurban" className="block">
          <div className="bg-white rounded-2xl p-6 shadow-lg active:scale-95 transition-transform">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                <Heart className="w-7 h-7 text-orange-600" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-900">Qurban 2025</h2>
                <p className="text-gray-600 mt-1">Swipe to match your cow</p>
                <div className="mt-3">
                  <span className="text-2xl font-bold text-orange-600">3</span>
                  <span className="text-sm text-gray-500 ml-2">cows available</span>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </div>

      {/* Demo Badge */}
      <div className="fixed top-4 right-4 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full text-sm font-bold shadow-lg z-50">
        DEMO
      </div>
    </div>
  );
}