import React from "react";
import { useEffect } from "react";
import { useState } from "react";

function App() {
  const url = "https://jsonplaceholder.typicode.com/posts";
  const [data, setData] = useState([]);
  const [input, setInput] = useState("");

  const fetchApi = () => {
    fetch(url)
      .then((response) => response.json())
      .then((data) => setData(data));
  };

  useEffect(() => {
    fetchApi();
  }, []);

  const handleInput = (e) => {
    setInput(e.target.value);
  };
  const handleClick = () => {
    if (input == "") {
      fetchApi();
      return;
    }
    const newData = data.filter((post) => post.title.includes(input));

    setData(newData);
  };
  return (
    <div>
      <div>
        <input onChange={handleInput} type="text" />
      </div>
      <div>
        <button onClick={() => handleClick()}>Submit</button>
      </div>
      <div>
        {data.map((posts, index) => (
          <div key={index}>
            <div>User ID: {posts.userId}</div>
            <div>ID: {posts.id}</div>
            <div>Title: {posts.title}</div>
            <div>Body: {posts.body}</div>
            <br />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
