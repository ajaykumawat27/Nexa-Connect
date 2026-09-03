import React, { useContext, useState } from "react";
import withAuth from "../utils/withAuth";
import { useNavigate } from "react-router-dom";
import { Button, IconButton, TextField } from "@mui/material";
import RestoreIcon from "@mui/icons-material/Restore";
import { AuthContext } from "../context/authContext";

function Home() {
  let navigate = useNavigate();
  const [meetingCode, setMeetingCode] = useState("");

  const { addToUserHistory } = useContext(AuthContext);

  let handleJoinVideoCall = async () => {
    await addToUserHistory(meetingCode);
    navigate(`/${meetingCode}`);
  };

  return (
    <>
      <div className="nexa-shell">
        <div className="nexa-nav">
          <div className="nexa-logo">
            <span className="nexa-dot" />
            <h2 style={{ color: "#A78BFA" }}>Nexa Connect</h2>
          </div>

          <div className="nexa-actions">
            <IconButton
              onClick={() => {
                navigate("/get_all_activity");
              }}
            >
              <RestoreIcon />
            </IconButton>
            <p>History</p>

            <Button
              variant="outlined"
              onClick={() => {
                localStorage.removeItem("token");
                navigate("/auth");
              }}
              sx={{
                borderRadius: "10px",
                textTransform: "none",
                borderColor: "#E7E8F0",
                color: "#14162B",
                fontWeight: 600,
              }}
            >
              Logout
            </Button>
          </div>
        </div>

        <div className="nexa-main">
          <div className="nexa-left">
            <span className="nexa-eyebrow">● Live &amp; ready</span>

            <h1 className="nexa-headline">Every meeting, one code away.</h1>

            <p className="nexa-sub">
              Seamless video meetings and real-time chat that bring people
              together, anytime, anywhere, effortlessly.
            </p>

            <div className="nexa-join-row">
              <TextField
                onChange={(e) => setMeetingCode(e.target.value)}
                id="outlined-basic"
                label="Meeting Code"
                variant="outlined"
                sx={{
                  minWidth: "220px",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                    background: "#FFFFFF",
                  },
                }}
              />
              <Button
                onClick={handleJoinVideoCall}
                variant="contained"
                sx={{
                  borderRadius: "10px",
                  textTransform: "none",
                  fontWeight: 600,
                  px: 3.5,
                  py: 1.7,
                  background: "#4F46E5",
                  boxShadow: "none",
                  "&:hover": {
                    background: "#4338CA",
                    boxShadow: "none",
                  },
                }}
              >
                Join
              </Button>
            </div>
          </div>

          <div className="nexa-right">
            <span className="nexa-ring" />
            <span className="nexa-ring delay" />
            <img srcSet="/logo3.png" alt="" />
          </div>
        </div>
      </div>
    </>
  );
}

export default withAuth(Home);
