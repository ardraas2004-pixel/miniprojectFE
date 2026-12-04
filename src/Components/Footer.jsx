

import { Link } from 'react-router-dom'
import {
  FaHome,
  FaCompass,
  FaHeart,
  FaSuitcase,
  FaPlusCircle
} from 'react-icons/fa'

function Footer() {
  return (
    <footer className="bg-[#626B4F] text-white text-center px-4 py-8">

      <h2 className="text-2xl font-bold mb-2">
        Voyara.
      </h2>

      <p className="text-sm mb-5">
        Explore the world. Create memories.
      </p>

      <div className="flex flex-wrap justify-center gap-6 mb-6">

        <Link to="/" className="flex items-center gap-2 hover:text-[#E5DFC9] transition">
          <FaHome /> Home
        </Link>

        <Link to="/explore" className="flex items-center gap-2 hover:text-[#E5DFC9] transition">
          <FaCompass /> Explore
        </Link>

        <Link to="/addtrip" className="flex items-center gap-2 hover:text-[#E5DFC9] transition">
          <FaPlusCircle /> Add Trip
        </Link>

        <Link to="/favorites" className="flex items-center gap-2 hover:text-[#E5DFC9] transition">
          <FaHeart /> Favorites
        </Link>

        <Link to="/mytrips" className="flex items-center gap-2 hover:text-[#E5DFC9] transition">
          <FaSuitcase /> My Trips
        </Link>

      </div>

      <div className="border-t border-white/30 max-w-5xl mx-auto mb-5"></div>

      <p className="text-sm text-gray-200">
        © 2026 Voyara. All Rights Reserved.
      </p>

    </footer>
  )
}

export default Footer
