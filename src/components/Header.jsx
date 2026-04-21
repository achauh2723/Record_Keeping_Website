import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import "../App.css";
import { React, useState } from "react";

const Header = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [data, setData] = useState([]);

  function addData() {
    setData([...data, { name, email }]);
    setName("");
    setEmail("");
  }

  function removeData(index) {
    const arr = data;
    arr.splice(index, 1);
    setData([...arr]);
  }

  return (
    <>
      <h1 className="Heading">Record Keeping Website</h1>
      <br></br>
      <Stack spacing={2} direction="row" className="container">
        <TextField
          id="outlined-basic"
          value={name}
          label="Name"
          variant="outlined"
          onChange={(event) => setName(event.target.value)}
        />
        <TextField
          id="outlined-basic"
          value={email}
          label="Email"
          variant="outlined"
          onChange={(event) => setEmail(event.target.value)}
        />
        <Button variant="contained" onClick={addData}>
          Add
        </Button>
      </Stack>
      <br></br>
      <br></br>
      <div className="main">
        <div className="main1">
          <h2 id="m2">Name</h2>
          <h2 id="m2">Email</h2>
          <h2 id="m2">Remove</h2>
        </div>
        {data.map((element, index) => {
          return (
            <div className="main2">
              <h2 id="m2">{element.name}</h2>
              <h2 id="m2">{element.email}</h2>
              <button onClick={removeData} style={{width: "90px"}}>Remove</button>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Header;
