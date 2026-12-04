
import { Link, useParams } from 'react-router-dom'

import {
  Card,
  CardContent,
  Button,
  Typography,
  Divider
} from '@mui/material'

function DestinationDetails() {

  const { id } = useParams()

  const destinations = [
    {
      id: 1,
      name: "Manali",
      location: "Himachal Pradesh, India",
      image: "https://www.snowvalleyresorts.com/wp-content/uploads/featurd-image-min.webp",
      description: "Manali is a beautiful hill station known for its mountains, snowy landscapes, adventure activities and natural beauty.",
      budget: "₹21,000 – ₹33,500"
    },
    {
      id: 2,
      name: "Shimla",
      location: "Himachal Pradesh, India",
      image: "https://th.bing.com/th/id/R.dadb5905727159bc726ab48cf3bafc88?rik=KG0xbYy3Fr%2fg7A&riu=http%3a%2f%2fimage3.mouthshut.com%2fimages%2fimagesp%2f925003655s.jpg&ehk=CrTEZ%2bw%2fnIRP9yLRlmKLSeVsMy5oV0l6woIVJbD0DLc%3d&risl=&pid=ImgRaw&r=0",
      description: "Shimla is a charming hill station famous for its colonial architecture, beautiful mountains, pleasant weather and scenic views.",
      budget: "₹19,500 – ₹32,000"
    },
    {
      id: 3,
      name: "Munnar",
      location: "Kerala, India",
      image: "https://irisholidays.com/keralatourism/wp-content/uploads/2013/01/munnar-tea-plantations.jpg",
      description: "Munnar is a peaceful hill station in Kerala known for its beautiful tea plantations, green hills, waterfalls and cool climate.",
      budget: "₹8,000 – ₹13,500"
    },
    {
      id: 4,
      name: "Kashmir",
      location: "India",
      image: "https://img.veenaworld.com/wp-content/uploads/2023/01/shutterstock_2044050407-scaled.jpg",
      description: "Kashmir is famous for its breathtaking valleys, snow-covered mountains, beautiful lakes and stunning natural landscapes.",
      budget: "₹23,500 – ₹38,500"
    },
    {
      id: 5,
      name: "Tokyo",
      location: "Japan",
      image: "https://goldensmiletravel.com/_next/image?url=https%3A%2F%2Fadmin.goldensmiletravel.com%2Fupload%2Fold%2Fimages%2F2023%2F07%2F03%2Fimage4-1688355394.jpg&w=1200&q=80",
      description: "Tokyo is an exciting city known for its modern technology, traditional temples, shopping streets and delicious food.",
      budget: "₹60,000 – ₹93,000"
    },
    {
      id: 6,
      name: "Switzerland",
      location: "Switzerland",
      image: "https://cdn1.matadornetwork.com/blogs/1/2018/10/Waterfall-in-Lauterbrunnen-village.jpg",
      description: "Switzerland is known for its beautiful Alps, peaceful villages, crystal-clear lakes and breathtaking mountain scenery.",
      budget: "₹1,02,000 – ₹1,56,000"
    },
    {
      id: 7,
      name: "Paris",
      location: "France",
      image: "https://media.cntraveler.com/photos/5cf96a9dd9fb41f17ed08435/master/w_1200,c_limit/Eiffel%20Tower_GettyImages-1005348968.jpg",
      description: "Paris is a beautiful city famous for the Eiffel Tower, art museums, romantic streets, fashion and wonderful architecture.",
      budget: "₹83,000 – ₹1,30,000"
    },
    {
      id: 8,
      name: "Bali",
      location: "Indonesia",
      image: "https://tse2.mm.bing.net/th/id/OIP.lDq5ek7Vofdo-WxV1vuWnAHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
      description: "Bali is a tropical destination famous for its beautiful beaches, temples, green rice terraces and relaxing atmosphere.",
      budget: "₹36,000 – ₹61,000"
    },
    {
      id: 9,
      name: "Jaipur",
      location: "Rajasthan, India",
      image: "https://static.toiimg.com/thumb/110183308/Jaipur.jpg?width=636&height=358&resize=4",
      description: "Jaipur, also known as the Pink City, is famous for its royal palaces, forts, colourful markets and rich history.",
      budget: "₹18,000 – ₹28,500"
    }
  ]

  // Find selected destination
  const selectedDestination = destinations.find(
    (place) => place.id === Number(id)
  )

  return (

    <div
      className="min-h-screen w-full px-4 sm:px-6 py-8 sm:py-12 bg-cover bg-center bg-fixed"
      style={{
        backgroundImage:
          "linear-gradient(rgba(247,245,237,0.78), rgba(247,245,237,0.88)), url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1920')"
      }}
    >

      {selectedDestination ? (

        <Card
          className="max-w-4xl mx-auto overflow-hidden"
          sx={{
            borderRadius: "16px",
            backgroundColor: "rgba(255,255,255,0.96)",
            boxShadow: "0 8px 30px rgba(0,0,0,0.12)"
          }}
        >

          {/* Destination Image */}

          <img
            src={selectedDestination.image}
            alt={selectedDestination.name}
            className="w-full h-56 sm:h-72 md:h-96 object-cover"
          />

          <CardContent className="p-5 sm:p-8">

            {/* Destination Name */}

            <Typography
              variant="h4"
              className="font-bold text-[#626B4F] mt-2"
              sx={{
                fontWeight: "bold",
                fontSize: { xs: "26px", sm: "34px" }
              }}
            >
              {selectedDestination.name}
            </Typography>

            {/* Location */}

            <Typography className="text-gray-600 mt-3">
              {selectedDestination.location}
            </Typography>

            {/* Description */}

            <Typography className="text-gray-700 mt-5 leading-relaxed">
              {selectedDestination.description}
            </Typography>

            <Divider sx={{ my: 4 }} />

            {/* Estimated Budget */}

            <div className="bg-[#F7F5ED] rounded-xl p-5 sm:p-6">

              <Typography
                variant="h5"
                className="font-bold text-[#626B4F]"
                sx={{ fontWeight: "bold" }}
              >
                Estimated Budget
              </Typography>

              <Typography className="text-gray-600 mt-2">
                Per Person · 4 Days / 3 Nights
              </Typography>

              <Typography
                variant="h4"
                className="font-bold text-[#626B4F] mt-3"
                sx={{
                  fontWeight: "bold",
                  fontSize: { xs: "24px", sm: "32px" }
                }}
              >
                {selectedDestination.budget}
              </Typography>

            </div>

            {/* Plan a Trip Button */}

            <Button
              component={Link}
              to="/addtrip"
              variant="contained"
              fullWidth
              sx={{
                backgroundColor: '#626B4F',
                marginTop: '24px',
                padding: '12px',
                borderRadius: '8px',
                textTransform: 'none',
                fontSize: '16px',
                '&:hover': {
                  backgroundColor: '#4F583F'
                }
              }}
            >
              Plan a Trip
            </Button>

          </CardContent>

        </Card>

      ) : (

        <Typography className="text-center text-gray-700">
          Destination not found!
        </Typography>

      )}

    </div>
  )
}

export default DestinationDetails
