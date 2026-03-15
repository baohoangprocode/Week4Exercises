import React from "react";
import { useEffect, useState } from "react";
import Axios from "axios";
function App() {
  const url = "https://69b6ca8a583f543fbd9e8ebe.mockapi.io/todo/test";
  const [data, setData] = useState([]);
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("add");

  const fetchData = async () => {
    const response = await fetch(url);
    const data = await response.json();
    setData(data);
  };
  const handleTitleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleDescriptionChange = (e) => {
    setDescription(e.target.value);
  };

  const handleClick = async () => {
    if (type === "update") {
      await updateData();
      return;
    }

    await Axios.post(url, {
      title: title,
      description: description,
    });

    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getUpdateData = ({ id, title, description }) => {
    setId(id);
    setTitle(title);
    setDescription(description);
    setType("update");
  };

  const updateData = async () => {
    await Axios.put(`${url}/${id}`, {
      title: title,
      description: description,
      id: id,
    });

    fetchData();
    setType("add");
  };

  const deleteData = async (id) => {
    await Axios.delete(`${url}/${id}`);

    fetchData();
  };
  return (
    <div>
      <div>
        <h2>Add Todo</h2>

        <div>
          <input
            value={title}
            onChange={handleTitleChange}
            type="text"
            placeholder="Title"
          />
        </div>

        <div>
          <textarea
            value={description}
            onChange={handleDescriptionChange}
            placeholder="Description"
          ></textarea>
        </div>

        <button onClick={() => handleClick()}>Submit</button>
      </div>

      <hr />

      {data.map((item, index) => (
        <div key={index}>
          <div>ID: {item.id}</div>
          <div>Create at: {item.createdAt}</div>
          <div>Title: {item.title}</div>
          <div>Description: {item.description}</div>

          <button onClick={() => getUpdateData(item)}>Edit</button>
          <button onClick={() => deleteData(item.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;
