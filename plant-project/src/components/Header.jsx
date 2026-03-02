import { Link } from 'react-router-dom'
import { Leaf, Home as HomeIcon, BookOpen, Info } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-emerald-800 text-white shadow-md sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center">
        <Link to="/" className="flex items-center gap-2 mb-4 sm:mb-0">
          <Leaf className="w-8 h-8 text-emerald-300" />
          <h1 className="text-2xl font-bold tracking-wider">Flower Plant</h1>
        </Link>
        
        <nav className="flex gap-2 sm:gap-6">
          <Link to="/" className="flex items-center gap-1 px-3 py-2 rounded-md hover:bg-emerald-700/50">
            <HomeIcon className="w-4 h-4" /> Home
          </Link>
          <Link to="/my-plants" className="flex items-center gap-1 px-3 py-2 rounded-md hover:bg-emerald-700/50">
            <BookOpen className="w-4 h-4" /> My Plants
          </Link>
          <Link to="/about" className="flex items-center gap-1 px-3 py-2 rounded-md hover:bg-emerald-700/50">
            <Info className="w-4 h-4" /> About
          </Link>
        </nav>
      </div>
    </header>
  );
}