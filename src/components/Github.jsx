import { Box, Button, TextField, Typography } from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";

const Github = () => {
  const [username, setUsername] = useState("");
  const [data, setData] = useState(null);
//   const [repos, setRepos] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    if (!username) {
      return;
    }
    setLoading(true);
    setError("");

    try {
      const response =await axios.get(
        `https://api.github.com/users/${username}`
      );
      console.log("response", response.data);
      setData(response.data);


    }catch(err) {
        console.log(err);
        setData(null)
      setError("their is some issue");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!username) {
      return;
    } else {
      setTimeout(() => {
        fetchData();
      }, 2000);
    }
  },[username]);

  return (
    <div>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <form
          style={{
            height: "auto",
            width: "700px",
            background: "#ffb3b3",
            padding: "50px",
            gap: "10px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Typography sx={{ color: "#800060", fontSize: "30px" }}>
            GITHUB PROFILE
          </Typography>

          <TextField

            type="text"
            name="username"
            value={username}
            onChange={(e) => {setUsername(e.target.value)}}
          />
          {data && (
            <div>
              <p> AVATAR : {data.avatar_url}</p>
              <p> BIO : {data.bio}</p>
              <p> REPO LIST : {data.repos_url}</p>
              <p> FOLLOWER COUNT : {data.followers}</p>
            </div>
          )}

            {/* <p> AVATAR : {data.avatar_url}</p>
              <p> BIO : {data.bio}</p>
              <p> REPO LIST : {data.repos_url}</p>
              <p> FOLLOWER COUNT : {data.followers}</p> */}

          <Button
            type="submit"
            sx={{ color: "#800060", fontSize: "20px", fontStyle: "bold" }}
          >
            submit
          </Button>

          {error && <p>{error}</p>}
          {loading && <p>loading.........</p>}
        </form>
      </Box>
    </div>
  );
};

export default Github;
