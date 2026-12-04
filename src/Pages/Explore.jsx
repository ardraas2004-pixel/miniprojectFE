
import { Link } from "react-router-dom";
import { useState } from "react";
import { FaHeart, FaSearch } from "react-icons/fa";

import {
  Card,
  CardContent,
  Button,
  Typography,
  TextField
} from "@mui/material";

function Explore() {

  const [searchTerm, setSearchTerm] = useState("");

  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  });

  const destinations = [
    {
      id: 1,
      name: "Manali",
      location: "Himachal Pradesh, India",
      image: "https://www.snowvalleyresorts.com/wp-content/uploads/featurd-image-min.webp",
    },
    {
      id: 2,
      name: "Shimla",
      location: "Himachal Pradesh, India",
      image: "https://th.bing.com/th/id/R.dadb5905727159bc726ab48cf3bafc88?rik=KG0xbYy3Fr%2fg7A&riu=http%3a%2f%2fimage3.mouthshut.com%2fimages%2fimagesp%2f925003655s.jpg&ehk=CrTEZ%2bw%2fnIRP9yLRlmKLSeVsMy5oV0l6woIVJbD0DLc%3d&risl=&pid=ImgRaw&r=0",
    },
    {
      id: 3,
      name: "Munnar",
      location: "Kerala, India",
      image: "https://irisholidays.com/keralatourism/wp-content/uploads/2013/01/munnar-tea-plantations.jpg",
    },
    {
      id: 4,
      name: "Kashmir",
      location: "India",
      image: "https://img.veenaworld.com/wp-content/uploads/2023/01/shutterstock_2044050407-scaled.jpg",
    },
    {
      id: 5,
      name: "Tokyo",
      location: "Japan",
      image: "https://goldensmiletravel.com/_next/image?url=https%3A%2F%2Fadmin.goldensmiletravel.com%2Fupload%2Fold%2Fimages%2F2023%2F07%2F03%2Fimage4-1688355394.jpg&w=1200&q=80",
    },
    {
      id: 6,
      name: "Switzerland",
      location: "Switzerland",
      image: "https://cdn1.matadornetwork.com/blogs/1/2018/10/Waterfall-in-Lauterbrunnen-village.jpg",
    },
    {
      id: 7,
      name: "Paris",
      location: "France",
      image: "https://media.cntraveler.com/photos/5cf96a9dd9fb41f17ed08435/master/w_1200,c_limit/Eiffel%20Tower_GettyImages-1005348968.jpg",
    },
    {
      id: 8,
      name: "Bali",
      location: "Indonesia",
      image: "https://tse2.mm.bing.net/th/id/OIP.lDq5ek7Vofdo-WxV1vuWnAHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      id: 9,
      name: "Jaipur",
      location: "Rajasthan, India",
      image: "https://static.toiimg.com/thumb/110183308/Jaipur.jpg?width=636&height=358&resize=4",
    },
  ];

  const handleFavorite = (place) => {

    const alreadyExists = favorites.some(
      (item) => item.id === place.id
    );

    if (alreadyExists) {
      alert("Already added to Favorites!");
      return;
    }

    const updatedFavorites = [...favorites, place];

    setFavorites(updatedFavorites);

    localStorage.setItem(
      "favorites",
      JSON.stringify(updatedFavorites)
    );

    alert("Added to Favorites!");
  };

  const filteredDestinations = destinations.filter((place) =>
    place.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    place.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (

    <div
      className="min-h-screen w-full px-4 sm:px-6 md:px-8 py-8 sm:py-10 bg-cover bg-center bg-fixed"
      style={{
        backgroundImage:
          "linear-gradient(rgba(247,245,237,0.82), rgba(247,245,237,0.88)), url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1920')"
      }}
    >

      {/* Heading */}
      <div className="text-center mb-8">

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#626B4F] mb-3">
          Explore Destinations
        </h1>

        <p className="text-gray-700 text-sm sm:text-base">
          Discover beautiful places and plan your next adventure.
        </p>

      </div>

      {/* Search Bar */}
      <div className="flex justify-center mb-8 sm:mb-10">

        <TextField
          placeholder="Search destinations..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          fullWidth
          sx={{
            maxWidth: "450px",
            backgroundColor: "white",
            borderRadius: 2,
            "& .MuiOutlinedInput-root.Mui-focused fieldset": {
              borderColor: "#626B4F",
            },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <FaSearch className="text-[#626B4F] mr-3" />
              ),
            },
          }}
        />

      </div>

      {/* Destination Cards */}
      {filteredDestinations.length === 0 ? (

        <Typography className="text-center text-gray-600">
          No destinations found!
        </Typography>

      ) : (

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 max-w-7xl mx-auto">

          {filteredDestinations.map((place) => (

            <Card
              key={place.id}
              className="overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              sx={{
                borderRadius: "14px",
                display: "flex",
                flexDirection: "column",
                height: "100%"
              }}
            >

              <img
                src={place.image}
                alt={place.name}
                className="w-full h-48 sm:h-52 md:h-56 object-cover"
              />

              <CardContent className="text-center flex flex-col flex-grow p-4 sm:p-5">

                <Typography
                  variant="h5"
                  className="font-bold text-[#626B4F]"
                >
                  {place.name}
                </Typography>

                <Typography className="text-gray-600 mt-2">
                  {place.location}
                </Typography>

                <div className="flex justify-center items-center gap-2 sm:gap-3 mt-auto pt-5">

                  <Button
                    component={Link}
                    to={`/destination/${place.id}`}
                    variant="contained"
                    size="medium"
                    sx={{
                      backgroundColor: "#626B4F",
                      "&:hover": {
                        backgroundColor: "#4F583F",
                      },
                      borderRadius: "8px",
                      textTransform: "none",
                      fontSize: { xs: "12px", sm: "14px" }
                    }}
                  >
                    View Details
                  </Button>

                  <Button
                    onClick={() => handleFavorite(place)}
                    aria-label={`Add ${place.name} to favorites`}
                    sx={{
                      minWidth: "42px",
                      color: "#626B4F"
                    }}
                  >
                    <FaHeart
                      color={
                        favorites.some(
                          (item) => item.id === place.id
                        )
                          ? "red"
                          : "#626B4F"
                      }
                      size={22}
                    />
                  </Button>

                </div>

              </CardContent>

            </Card>

          ))}

        </div>

      )}

    </div>
  );
}

export default Explore;
