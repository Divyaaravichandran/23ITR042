import React, { useEffect, useState } from "react";
import { Container, Typography } from "@mui/material";
import "./App.css";

function App() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await fetch(
        "http://4.224.186.213/evaluation-service/notifications",
        {
          headers: {
            Authorization: "DmRnkUkTJAadfCfd",
          },
        }
      );
      const data = await res.json();
      setNotifications(data.notifications || []);
    } catch (err) {
      console.log("API failed, using mock data");
      setNotifications(mockData);
    }
  };

  const mockData = [
    {
      ID: 1,
      Message: "Placement drive tomorrow",
      Type: "Placement",
      Timestamp: "2026-05-18T10:00:00Z",
    },
    {
      ID: 2,
      Message: "Exam results declared",
      Type: "Result",
      Timestamp: "2026-05-17T09:00:00Z",
    },
    {
      ID: 3,
      Message: "Event postponed",
      Type: "Event",
      Timestamp: "2026-05-16T08:00:00Z",
    }
  ];

  return (
    <Container>
      <Typography variant="h4">Campus Notifications</Typography>

      {notifications.map((n) => (
        <div key={n.ID}>
          <p>{n.Message}</p>
        </div>
      ))}
    </Container>
  );
}

export default App;