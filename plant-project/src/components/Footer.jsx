import { Leaf } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-emerald-900 text-emerald-100 py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
            <Leaf className="w-5 h-5 text-emerald-400" /> Flower Plant
          </h3>
          <p className="text-sm text-emerald-300 max-w-sm">
            A community for plant enthusiasts, gardeners, and beginners looking to learn about plant care.
          </p>
        </div>
        <div className="md:text-right">
          <h4 className="font-semibold mb-2">Contact Information</h4>
          <p className="text-sm">123 Botanical Lane, Green City</p>
          <p className="text-sm">2345 Copenhagen, Denmark</p>
          <p className="text-sm mt-2">Email: flowplant123@flowerplant2026.dk</p>
          <p className="text-sm">Mobile: +45 20 76 76 5</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 mt-8 pt-4 border-t border-emerald-800 text-center text-sm text-emerald-400">
        &copy; {new Date().getFullYear()} Flower Plant. All rights reserved.
      </div>
    </footer>
  );
}