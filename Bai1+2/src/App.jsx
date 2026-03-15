import React, { useEffect } from "react";
import { useState } from "react";

function App() {
  const url = "https://jsonplaceholder.typicode.com/users";
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);

    fetch(url)
      .then((response) => response.json())
      .then((data) => setData(data))
      .catch((error) => setError("Error fetching data"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {loading ? (
        <div>Loading ...</div>
      ) : (
        data.map((user, index) => (
          <div key={index}>
            <div>Name: {user.name}</div>
            <div>Email:{user.email}</div>
          </div>
        ))
      )}

      {error && <div>{error}</div>}
    </div>
  );
}

export default App;
