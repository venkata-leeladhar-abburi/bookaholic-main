import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center px-4 text-center">
      <div className="relative mb-8">
        <h1 className="text-[8rem] md:text-[12rem] font-serif font-bold text-stone-200 leading-none">404</h1>
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-2xl md:text-3xl font-serif italic text-stone-800 font-bold">Page not found</p>
        </div>
      </div>
      
      <p className="text-stone-600 mb-12 max-w-md font-medium">
        Oops! The page you're looking for doesn't exist or has been moved to a new shelf.
      </p>
      
      <Link 
        href="/"
        className="bg-[#FF5C00] text-white px-8 py-4 rounded font-bold tracking-widest uppercase hover:bg-[#e05200] transition-colors flex items-center gap-2 shadow-lg"
      >
        <ArrowLeft className="w-4 h-4" /> BACK TO HOME
      </Link>
      
      <div className="mt-16 text-stone-300 font-serif italic text-xl opacity-50">
        "Not all those who wander are lost."
      </div>
    </div>
  );
}
