import { useState } from "react";
import axios from "axios";
import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  Avatar,
  List,
  ListItem,
  ListItemText,
  Stack,
  IconButton,
} from "@mui/material";
import { OpenInNew, Star } from "@mui/icons-material";
import ForkRightIcon from "@mui/icons-material/ForkRight";
import { toast } from "sonner";

const GithubAppNew = () => {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    setUserData(null);
    setRepos([]);

    if (!username.trim()) {
      setError("Please enter a GitHub username.");
      setLoading(false);
      return;
    }

    try {
      const Response = await axios.get(
        `https://api.github.com/users/${username}`
      );
      toast.success("FetchData Succesfully");
      //console.log("respose", Response?.data);
      setUserData(Response?.data);

      const reposResponse = await axios.get(
        `https://api.github.com/users/${username}/repos`
      );
      //console.log("Reposrespose", reposResponse?.data);

      setRepos(reposResponse?.data);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError(`User "${username}" not found.`);
      } else {
        setError("Show some error");
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Box
        sx={{
          minHeight: "80vh",
          backgroundColor: "#f0f2f5",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Container
          maxWidth="sm"
          sx={{
            backgroundColor: "white",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(26, 30, 230, 0.1)",
          }}
        >
          <Typography
            variant="h5"
            component="h1"
            gutterBottom
            sx={{ textAlign: "center", fontWeight: "bold" }}
          >
            GITHUB PROFILE
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mb: 3 }}>
            <TextField
              fullWidth
              label="Enter GitHub Username"
              variant="outlined"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <Button variant="contained" onClick={fetchData} disabled={loading}>
              Search
            </Button>
          </Stack>

          {loading && <p>LOADING.......</p>}
          {error && <p>{error}</p>}

          {userData && (
            <Box sx={{ mt: 4 }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  mb: 2,
                }}
              >
                <Avatar
                  src={userData.avatar_url}
                  sx={{ width: 120, height: 120, mb: 2 }}
                />
                <Typography
                  variant="h6"
                  component="h2"
                  sx={{ fontWeight: "bold" }}
                >
                  {userData.name || userData.login}
                </Typography>
                {userData.bio && (
                  <Typography variant="body2" sx={{ textAlign: "center" }}>
                    {userData.bio}
                  </Typography>
                )}
              </Box>

              <Stack
                direction="row"
                spacing={2}
                justifyContent="center"
                sx={{ mb: 2 }}
              >
                <Typography variant="body2">
                  FOLLOWER: <b>{userData.followers}</b>
                </Typography>
                <Typography variant="body2">
                  FOLLOWING: <b>{userData.following}</b>
                </Typography>
              </Stack>

              <Box sx={{ textAlign: "center", mb: 4 }}>
                <Button
                  href={userData.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlined"
                  size="small"
                  endIcon={<OpenInNew />}
                >
                  PROFILE
                </Button>
              </Box>

              <Typography variant="h6" component="h3" gutterBottom>
                REPOS ({repos.length})
              </Typography>
              {repos?.length > 0 ? (
                <List sx={{ maxHeight: 270, overflow: "auto" }}>
                  {repos?.map((repo) => (
                    <ListItem
                      key={repo.id}
                      sx={{
                        mb: 1,
                        p: 1.5,
                        border: "1px solid #ddd",
                        borderRadius: "4px",
                      }}
                    >
                      <ListItemText
                        primary={repo.name}
                        secondary={repo.description}
                      />
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={2}
                        sx={{ ml: 2 }}
                      >
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={0.5}
                        >
                          <Star sx={{ fontSize: 16 }} />

                          <Typography variant="body2">
                            {repo.stargazers_count}
                          </Typography>
                        </Stack>
                        <ForkRightIcon />
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={0.5}
                        >
                          <Typography variant="body2">
                            {repo.forks_count}
                          </Typography>
                        </Stack>

                        <IconButton
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          size="small"
                        >
                          <OpenInNew sx={{ fontSize: 20 }} />
                        </IconButton>
                      </Stack>
                    </ListItem>
                  ))}
                </List>
              ) : (
                <Typography>Not found</Typography>
              )}
            </Box>
          )}
        </Container>
      </Box>
    </>
  );
};

export default GithubAppNew;
