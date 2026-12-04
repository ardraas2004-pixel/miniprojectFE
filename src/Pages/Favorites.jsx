
import { useState, useEffect } from 'react'

import {
  Card,
  CardContent,
  Button,
  Typography
} from '@mui/material'

import { FaHeart } from 'react-icons/fa'

function Favorites() {

  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    const savedFavorites =
      JSON.parse(localStorage.getItem('favorites')) || []

    setFavorites(savedFavorites)
  }, [])

  const handleRemove = (id) => {

    const updatedFavorites = favorites.filter(
      (place) => place.id !== id
    )

    setFavorites(updatedFavorites)

    localStorage.setItem(
      'favorites',
      JSON.stringify(updatedFavorites)
    )
  }

  return (

    <div
      className="min-h-screen w-full px-4 sm:px-6 md:px-8 py-8 sm:py-10 bg-cover bg-center bg-fixed"
      style={{
        backgroundImage:
          "linear-gradient(rgba(247,245,237,0.82), rgba(247,245,237,0.88)), url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1920')"
      }}
    >

      {/* Heading */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#626B4F] text-center mb-3">

        My Favorites

        <FaHeart className="inline text-red-500 ml-2" />

      </h1>

      <p className="text-center text-gray-700 mb-8 sm:mb-10 text-sm sm:text-base">
        Your favorite destinations, all in one place.
      </p>

      {/* Favorite Destinations */}

      {favorites.length === 0 ? (

        <div className="text-center py-13">

          <Typography className="text-gray-700">
            No favorite destinations added yet!
          </Typography>

        </div>

      ) : (

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 max-w-7xl mx-auto">

          {favorites.map((place) => (

            <Card
              key={place.id}
              className="overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              sx={{
                borderRadius: '14px',
                backgroundColor: 'rgba(255,255,255,0.95)'
              }}
            >

              {/* Destination Image */}

              <img
                src={place.image}
                alt={place.name}
                className="w-full h-48 sm:h-52 md:h-56 object-cover"
              />

              <CardContent className="text-center p-4 sm:p-5">

                <Typography
                  variant="h5"
                  className="font-bold text-[#626B4F]"
                  sx={{ fontWeight: 'bold' }}
                >
                  {place.name}
                </Typography>

                <Typography className="text-gray-600 mb-4">
                  {place.location}
                </Typography>

                {/* Remove Favorite Button */}

                <Button
                  variant="contained"
                  onClick={() => handleRemove(place.id)}
                  sx={{
                    backgroundColor: '#626B4F',
                    '&:hover': {
                      backgroundColor: '#4F583F'
                    },
                    borderRadius: '8px',
                    textTransform: 'none'
                  }}
                >
                  <FaHeart className="mr-2" />
                  Remove Favorite
                </Button>

              </CardContent>

            </Card>

          ))}

        </div>

      )}

    </div>
  )
}

export default Favorites
