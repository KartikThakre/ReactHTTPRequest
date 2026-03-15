
//? sending the http reaquest to the backedn using the POST/PUT method
export async function updateUserPlaces(places) {
  const response = await fetch("http://localhost:3000/user-places", {
    method: 'PUT',
    body: JSON.stringify({places}),
    headers: {
      "Content-type": "application/json",
    },
  });

  const resData = await response.json();
  if (!response.ok) {
    throw new Error("Failed to update User data");
  }

  return resData.message;
}
