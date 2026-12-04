import {toast} from 'react-toastify'
import { Button, TextField } from "@mui/material";

import { useState, useEffect } from "react";
import axios from 'axios'
import {Dialog,DialogTitle,DialogContent,DialogActions} from "@mui/material"

function EditTrip({open, handleClose,trip,onUpdate}) {
  

  

  const [tripData, setTripData] = useState({
    tripName: "",
    destination: "",
    startDate: "",
    endDate: "",
    budget: "",
    description: "",
  });
  useEffect(() => {
  if (open && trip) {
    getsingleTrip();
  }
}, [open, trip]);
  
   const getsingleTrip = async  ()=>{
    try {
      let apiResponse =await axios.get(`https://miniprojectbe-wtay.onrender.com/trips/${trip.id}`)
      if (apiResponse.status===200){
        console.log(apiResponse)
      setTripData(apiResponse.data)

      }else{
        toast.error('api call failed, could not fetch  trip')
      }
      
    }
     catch (error) {
      console.log(error)
      toast.error('api called failed')
    }
   }

  // useEffect(() => {
  //  getsingleTrip()
  //   }
  // , [id]);

  const handleChange = (e) => {
    setTripData({ ...tripData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
  e.preventDefault();

  if (Object.values(tripData).some(value => !String(value).trim())) {
    toast.error("Please fill the form");
    return;
  }

  try {
    let apiResponse = await axios.put(
      `https://miniprojectbe-wtay.onrender.com/trips/${trip.id}`,
      tripData
    );

    if (apiResponse.status === 200) {
      toast.success("Trip updated successfully");
      onUpdate(apiResponse.data);
      handleClose();
    }
  } catch (error) {
    console.log(error);
    toast.error("Failed to update trip");
  }
};
 return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
    >

      <DialogTitle
        sx={{ color: "#626B4F", fontWeight: "bold" }}
      >
        Edit Trip
      </DialogTitle>

      <form onSubmit={handleSubmit}>

        <DialogContent>

          <TextField
            label="Trip Name"
            name="tripName"
            value={tripData.tripName}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          <TextField
            label="Destination"
            name="destination"
            value={tripData.destination}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          <TextField
            label="Start Date"
            name="startDate"
            type="date"
            value={tripData.startDate}
            onChange={handleChange}
            slotProps={{ inputLabel: { shrink: true } }}
            fullWidth
            margin="normal"
          />

          <TextField
            label="End Date"
            name="endDate"
            type="date"
            value={tripData.endDate}
            onChange={handleChange}
            slotProps={{ inputLabel: { shrink: true } }}
            fullWidth
            margin="normal"
          />

          <TextField
            label="Budget"
            name="budget"
            type="number"
            value={tripData.budget}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />

          <TextField
            label="Trip Description"
            name="description"
            value={tripData.description}
            onChange={handleChange}
            multiline
            rows={3}
            fullWidth
            margin="normal"
          />

        </DialogContent>

        <DialogActions sx={{ padding: 2 }}>

          <Button onClick={handleClose} color="inherit">
            Cancel
          </Button>

          <Button
            type="submit"
            variant="contained"
            sx={{
              backgroundColor: "#626B4F",
              "&:hover": {
                backgroundColor: "#4F583F"
              }
            }}
          >
            Update Trip
          </Button>

        </DialogActions>

      </form>

    </Dialog>
  );
}
export default EditTrip;