
import { Link } from 'react-router-dom'
import { Button, Paper } from '@mui/material'
import TravelExploreIcon from '@mui/icons-material/TravelExplore'
import FavoriteIcon from '@mui/icons-material/Favorite'
import EventAvailableIcon from '@mui/icons-material/EventAvailable'

function Home() {
  return (
    <div className="w-full overflow-hidden">

      {/* Background Section */}
      <div
        className="min-h-[75vh] sm:min-h-screen bg-cover bg-center flex items-center justify-center px-4 py-12"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e')"
        }}
      >

        <Paper
          elevation={5}
          className="w-full max-w-2xl text-center p-6 sm:p-10 md:p-14 rounded-xl"
          sx={{
            backgroundColor: 'rgba(0,0,0,0.4)',
            color: 'white',
            borderRadius: '16px'
          }}
        >

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Welcome to Voyara
          </h1>

          <p className="text-base sm:text-lg mb-6 leading-relaxed">
            Explore the world and create beautiful memories.
          </p>

          <Button
            component={Link}
            to="/explore"
            variant="contained"
            sx={{
              backgroundColor: '#626B4F',
              '&:hover': { backgroundColor: '#4D563D' },
              padding: '10px 24px',
              borderRadius: '8px'
            }}
          >
            Explore Now
          </Button>

        </Paper>
      </div>

      
      <section className="bg-[#F7F5ED] px-4 sm:px-8 md:px-12 py-12 sm:py-16 text-center">

        <h2 className="text-2xl sm:text-3xl font-bold text-[#626B4F] mb-8 sm:mb-10">
          Why Choose Voyara?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8 max-w-6xl mx-auto">

          {/* Easy Planning */}
          <Paper
            elevation={2}
            className="p-6 sm:p-8 rounded-xl"
            sx={{ borderRadius: '12px' }}
          >
            <EventAvailableIcon sx={{ fontSize: 40, color: '#626B4F' }} />

            <h3 className="text-lg sm:text-xl font-bold my-3">
              Easy Planning
            </h3>

            <p className="text-gray-600 text-sm sm:text-base">
              Plan your trips easily in one place.
            </p>
          </Paper>

          {/* Explore Places */}
          <Paper
            elevation={2}
            className="p-6 sm:p-8 rounded-xl"
            sx={{ borderRadius: '12px' }}
          >
            <TravelExploreIcon sx={{ fontSize: 40, color: '#626B4F' }} />

            <h3 className="text-lg sm:text-xl font-bold my-3">
              Explore Places
            </h3>

            <p className="text-gray-600 text-sm sm:text-base">
              Discover beautiful destinations.
            </p>
          </Paper>

          
          <Paper
            elevation={2}
            className="p-6 sm:p-8 rounded-xl"
            sx={{ borderRadius: '12px' }}
          >
            <FavoriteIcon sx={{ fontSize: 40, color: '#626B4F' }} />

            <h3 className="text-lg sm:text-xl font-bold my-3">
              Save Favorites
            </h3>

            <p className="text-gray-600 text-sm sm:text-base">
              Save your favorite travel destinations.
            </p>
          </Paper>

        </div>
      </section>

    </div>
  )
}

export default Home
