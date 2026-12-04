
import {
  Card,
  CardContent,
  Button,
  Typography,
  TextField,
} from "@mui/material";

import React, { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

function AddTrip() {

  const [tripData, setTripData] = useState({
    tripName: "",
    destination: "",
    startDate: "",
    endDate: "",
    budget: "",
    description: "",
  });

  const handleChange = (e) => {
    setTripData({ ...tripData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !tripData.tripName.trim() ||
      !tripData.destination.trim() ||
      !tripData.startDate ||
      !tripData.endDate ||
      !tripData.budget ||
      !tripData.description.trim()
    ) {
      toast.error("Please fill the form");
      return;
    }

    try {
      let apiResponse = await axios.post(
        "https://miniprojectbe-wtay.onrender.com/trips",
        tripData
      );

      console.log(apiResponse);

      if (apiResponse.status === 201) {
        toast.success("Trip added successfully");

        setTripData({
          tripName: "",
          destination: "",
          startDate: "",
          endDate: "",
          budget: "",
          description: "",
        });
      }

    } catch (error) {
      console.log(error);
      toast.error("Failed to add trip");
    }
  };

  return (

    <div
      className="min-h-screen w-full px-4 sm:px-6 py-8 sm:py-12 bg-cover bg-center bg-fixed"
      style={{
        backgroundImage:
          "linear-gradient(rgba(247,245,237,0.78), rgba(247,245,237,0.86)), url('https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1920')"
      }}
    >

      {/* Heading */}

      <div className="text-center mb-8 sm:mb-10">

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#626B4F] mb-3">
          Plan Your Next Adventure
        </h1>

        <p className="text-gray-700 text-sm sm:text-base">
          Create your trip and make unforgettable memories.
        </p>

      </div>

      {/* Trip Form */}

      <div className="flex justify-center">

        <Card
          className="w-full max-w-lg"
          sx={{
            borderRadius: "16px",
            backgroundColor: "rgba(255,255,255,0.94)",
            boxShadow: "0 8px 30px rgba(0,0,0,0.12)"
          }}
        >

          <CardContent sx={{ padding: { xs: 3, sm: 4 } }}>

            <Typography
              variant="h5"
              className="text-[#626B4F] font-bold text-center mb-6"
              sx={{ fontWeight: "bold", marginBottom: 3 }}
            >
              Add New Trip
            </Typography>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4"
            >

              <TextField
                label="Trip Name"
                name="tripName"
                placeholder="Enter trip name"
                fullWidth
                value={tripData.tripName}
                onChange={handleChange}
              />

              <TextField
                label="Destination"
                name="destination"
                placeholder="Enter destination"
                fullWidth
                value={tripData.destination}
                onChange={handleChange}
              />

              <TextField
                label="Start Date"
                name="startDate"
                type="date"
                fullWidth
                slotProps={{ inputLabel: { shrink: true } }}
                value={tripData.startDate}
                onChange={handleChange}
              />

              <TextField
                label="End Date"
                name="endDate"
                type="date"
                fullWidth
                slotProps={{ inputLabel: { shrink: true } }}
                value={tripData.endDate}
                onChange={handleChange}
              />

              <TextField
                label="Total Budget (₹)"
                name="budget"
                type="number"
                fullWidth
                value={tripData.budget}
                onChange={handleChange}
              />

              <TextField
                label="Trip Description"
                name="description"
                multiline
                rows={4}
                fullWidth
                value={tripData.description}
                onChange={handleChange}
              />

              {/* Submit Button */}

              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{
                  backgroundColor: "#626B4F",
                  padding: "12px",
                  borderRadius: "8px",
                  textTransform: "none",
                  fontSize: "16px",
                  "&:hover": {
                    backgroundColor: "#4F583F",
                  },
                }}
              >
                Add Trip
              </Button>

            </form>

          </CardContent>

        </Card>

      </div>

    </div>
  );
}

export default AddTrip;
