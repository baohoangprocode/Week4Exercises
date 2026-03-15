import React from "react";
import { useEffect } from "react";
import { useState } from "react";

function App() {
  const url = "https://jsonplaceholder.typicode.com/users";
  const [data, setData] = useState({});
  const [input, setInput] = useState(0);
  // useEffect(() => {
  //   fetch(url)
  //     .then((response) => response.json())
  //     .then((data) => setData(data));
  // }, []);
  const handleChange = (e) => {
    setInput(e.target.value);
  };
  const handleSubmit = () => {
    const newUrl = url + "/" + input;

    fetch(newUrl)
      .then((response) => response.json())
      .then((data) => setData(data));
  };
  return (
    <div>
      <div>
        <input onChange={handleChange} type="number" />
      </div>
      <div>
        <button
          onClick={() => {
            handleSubmit();
          }}
        >
          Submit
        </button>
        <div>
          <div>{data?.name}</div>
          <div>{data?.phone}</div>
          <div>{data?.website}</div>
        </div>
      </div>
    </div>
  );
}

export default App;
