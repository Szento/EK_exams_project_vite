import { useState, useEffect } from "react";

function PostalCodes() {
  const [postal, setPostal] = useState("");
  //need the exact URL,
  useEffect(() => {
    fetch(`http://localhost:8000/api/food-waste/${zip}`)
      .then((response) => {
        if (!response.ok) {
          if (response.status === 404) {
            throw new Error("Resourse not found(404)");
          } else if (response.status === 500) {
            throw new Error("Server error(500)");
          } else {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
        }
        return response.json();
      })
      .then((data) => {
        setPostal(data.value);
      })
      .catch((error) => {
        console.error("Error:", error.message);
      });
  }, []);

  return (
    <div>
        <h1>Postal-Codes</h1>;
        <p>{postal}</p>
    </div>
  );
}

export default PostalCodes;
