


import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaHeart, FaBars, FaTimes } from 'react-icons/fa'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-[#626B4F] text-white px-4 sm:px-8 py-4">

      <div className="flex justify-between items-center">

        <Link to="/" className="text-2xl font-bold">
          Voyara.
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">

          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link>

          <Link to="/favorites" title="Favorites">
            <FaHeart className="text-xl hover:text-red-300" />
          </Link>

          <Link to="/mytrips">My Trips</Link>

          <Link
            to="/addtrip"
            className="bg-[#F7F5ED] text-[#626B4F] px-4 py-2 rounded-lg"
          >
            + Add Trip
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-5 mt-5 pb-3">

          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <Link to="/explore" onClick={() => setMenuOpen(false)}>
            Explore
          </Link>

          <Link
            to="/favorites"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2"
          >
            <FaHeart /> Favorites
          </Link>

          <Link to="/mytrips" onClick={() => setMenuOpen(false)}>
            My Trips
          </Link>

          <Link
            to="/addtrip"
            onClick={() => setMenuOpen(false)}
            className="bg-[#F7F5ED] text-[#626B4F] px-4 py-2 rounded-lg w-fit"
          >
            + Add Trip
          </Link>

        </div>
      )}

    </nav>
  )
}

export default Navbar
