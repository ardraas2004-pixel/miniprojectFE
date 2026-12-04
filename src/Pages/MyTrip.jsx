
import { useEffect, useState } from "react";
import EditTrip from "./EditTrip";
import { toast } from "react-toastify";
import { Card, CardContent, Button, Typography } from "@mui/material";
import axios from "axios";

function MyTrips() {

  const [trips, setTrips] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState(null);

  useEffect(() => {
    getTrips();
  }, []);

  const getTrips = async () => {
    try {
      let apiResponse = await axios.get("https://miniprojectbe-wtay.onrender.com/trips");

      if (apiResponse.status === 200) {
        setTrips(apiResponse.data);
      } else {
        toast.error("Could not fetch trips");
      }

    } catch (error) {
      console.log(error);
      toast.error("API call failed");
    }
  };

  const handleDelete = async (id) => {
    try {
      let apiResponse = await axios.delete(
        `https://miniprojectbe-wtay.onrender.com/trips/${id}`
      );

      if (apiResponse.status === 200) {
        toast.success("Trip deleted successfully");
        getTrips();
      } else {
        toast.error("Deletion failed");
      }

    } catch (error) {
      console.log(error);
      toast.error("Deletion failed");
    }
  };

  const handleEdit = (trip) => {
    setSelectedTrip(trip);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleUpdate = (updatedTrip) => {
    setTrips((prevTrips) =>
      prevTrips.map((trip) =>
        trip.id === updatedTrip.id ? updatedTrip : trip
      )
    );
  };

  return (

    <div
      className="min-h-screen w-full px-4 sm:px-6 md:px-8 py-8 sm:py-10 bg-cover bg-center bg-fixed"
      style={{
        backgroundImage:
          "linear-gradient(rgba(247,245,237,0.82), rgba(247,245,237,0.88)), url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1920')"
      }}
    >

      {/* Heading */}
      <div className="text-center mb-8 sm:mb-10">

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#626B4F] mb-3">
          My Trips
        </h1>

        <p className="text-gray-700 text-sm sm:text-base">
          Manage and organize your travel plans.
        </p>

      </div>

      {/* Trip Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 max-w-7xl mx-auto">

        {trips.length > 0 ? (

          trips.map((trip) => (

            <Card
              key={trip.id}
              className="overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              sx={{
                borderRadius: "14px",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                backgroundColor: "rgba(255,255,255,0.95)"
              }}
            >

              <CardContent className="p-5 sm:p-6 flex flex-col flex-grow">

                <Typography
                  variant="h5"
                  className="font-bold text-[#626B4F] mb-4"
                  sx={{ fontWeight: "bold" }}
                >
                  {trip.tripName}
                </Typography>

                <div className="space-y-3 flex-grow">

                  <Typography className="text-gray-600 break-words">
                    <strong>Destination:</strong> {trip.destination}
                  </Typography>

                  <Typography className="text-gray-600">
                    <strong>Start Date:</strong> {trip.startDate}
                  </Typography>

                  <Typography className="text-gray-600">
                    <strong>End Date:</strong> {trip.endDate}
                  </Typography>

                  <Typography className="text-gray-600">
                    <strong>Budget:</strong> ₹{trip.budget}
                  </Typography>

                  <Typography className="text-gray-600 break-words">
                    <strong>Description:</strong> {trip.description}
                  </Typography>

                </div>

                {/* Action Buttons */}
                <div className="flex flex-col xs:flex-row sm:flex-row gap-3 mt-6">

                  <Button
                    fullWidth
                    variant="contained"
                    onClick={() => handleEdit(trip)}
                    sx={{
                      backgroundColor: "#626B4F",
                      "&:hover": {
                        backgroundColor: "#4F583F",
                      },
                      borderRadius: "8px",
                      textTransform: "none"
                    }}
                  >
                    Edit
                  </Button>

                  <Button
                    fullWidth
                    variant="contained"
                    color="error"
                    onClick={() => handleDelete(trip.id)}
                    sx={{
                      borderRadius: "8px",
                      textTransform: "none"
                    }}
                  >
                    Delete
                  </Button>

                </div>

              </CardContent>

            </Card>

          ))

        ) : (

          <div className="col-span-full text-center py-12">

            <Typography className="text-gray-700 text-base sm:text-lg">
              No trips added yet. Start planning your next adventure!
            </Typography>

          </div>

        )}

      </div>

      {/* Edit Dialog */}
      <EditTrip
        open={open}
        handleClose={handleClose}
        trip={selectedTrip}
        onUpdate={handleUpdate}
      />

    </div>
  );
}

export default MyTrips;
