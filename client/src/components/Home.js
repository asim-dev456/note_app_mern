import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [data, setData] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [noteid, setNoteid] = useState(null);

  const handlesubmit = async (e) => {
    e.preventDefault();

    if (noteid === null) {
      await axios
        .post("http://localhost:9000/addnote", { title, description })
        .then((res) => console.log(res.data.message))
        .catch((error) => console.log(error));
    } else {
      e.preventDefault();
      await axios
        .put(`http://localhost:9000/updatenote/${noteid}`, {
          title,
          description,
        })
        .then((res) => console.log(res.data.message))
        .catch((error) => console.log(error));

      setNoteid(null);
    }
    setTitle("");
    setDescription("");
  };

  const HandleDelete = async (id) => {
    console.log(id);
    await axios
      .delete(`http://localhost:9000/deletenote/${id}`)
      .then((res) => console.log(res.data.message))
      .catch((error) => console.log(error));
  };

  const HandleEdit = (id, title, description) => {
    console.log(id);
    setTitle(title);
    setDescription(description);
    setNoteid(id);
  };

  useEffect(() => {
    axios
      .get("http://localhost:9000/getnotes")
      .then((res) => setData(res.data))
      .catch((error) => console.log(error));
  });

  return (
    <div>
      <form action="" onSubmit={handlesubmit}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter the title"
          name=""
          id="title"
        />
        <br />
        <textarea
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter the description"
          name=""
          id="description"
        ></textarea>
        <br />
        {noteid === null ? (
          <button>Add Note</button>
        ) : (
          <button>Update Note</button>
        )}
      </form>
      <hr />
      {data.map((item, index) => {
        return (
          <div key={index}>
            <h1>{item.title}</h1>
            <p>{item.description}</p>
            <p>
              <button
                onClick={() =>
                  HandleEdit(item._id, item.title, item.description)
                }
              >
                Edit
              </button>
              <button onClick={() => HandleDelete(item._id)}>Delete</button>
            </p>
          </div>
        );
      })}
    </div>
  );
}
