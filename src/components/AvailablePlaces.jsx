import { useEffect, useState } from "react";
import Places from "./Places.jsx";
import Error from "./Error.jsx";
import {sortPlacesByDistance} from "../loc.js";

export default function AvailablePlaces({ onSelectPlace }) {
  //? Hnadling the data loading state by useState isFetching
  const [isFetching, setIsFetching] = useState(false);
  const [availablePlaces, setAvailablePlaces] = useState([]);
  const [error, setError] = useState();

  //? to fetch the AvailablePlaces Data from Backend
  //? useEffect hooks use here for avoiding the infinite loop bcoz the component get excuted so with the http request function get excuted and leads the infinite loop
  // useEffect(() => {
  //   fetch("http://localhost:3000/places")
  //     .then((response) => {
  //       console.log("infinite loop");
  //       // response here showing the status od response wheather its get successful or failed
  //       console.log(response);
  //       return response.json();
  //     })

  //     .then((resData) => {
  //       console.log(resData);
  //       setAvailablePlaces(resData.places);
  //     });
  // }, []);

  //? by usin async and await how to write the function
  useEffect(() => {
    setIsFetching(true);
    const fetchPlace = async () => {
      const response = await fetch("http://localhost:3000/places");
      const resData = await response.json();

      //? Handling the HTTPs Error by using try catch block
      try {
        if (!response.ok) {
          throw new Error("Failed to fetch the Places");
        }

        //? sorting the places as per the my current geoLocation
        navigator.geolocation.getCurrentPosition((position) => {
          const sortedPlaces = sortPlacesByDistance(
            resData.places,
            position.coords.latitude,
            position.coords.longitude
          );
          setAvailablePlaces(sortedPlaces);
          setIsFetching(false);
        });
      } catch (error) {
        setError({
          message:
            error.message || "Could not Fetch Place, Please try again later",
        });
        setIsFetching(false);
      }
      
    };
    fetchPlace();
  }, []);

  if (error) {
    return <Error title="An Error Occured!!!" message={error.message} />;
  }

  return (
    <Places
      title="Available Places"
      places={availablePlaces}
      isLoading={isFetching}
      loadingText="Fetching Place Data..."
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
    />
  );
}
