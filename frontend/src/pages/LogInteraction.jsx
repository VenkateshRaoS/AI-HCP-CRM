import { useState } from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
  TextField,
  Button,
} from "@mui/material";

import api from "../services/api";
import AIChat from "../components/AIChat";

function LogInteraction() {
  const [formData, setFormData] = useState({
    hcp_name: "",
    interaction_type: "",
    date: "",
    attendees: "",
    topic: "",
    materials_shared: "",
    samples: "",
    sentiment: "",
    follow_up: "",
    notes: "",
  });

  const saveInteraction = async () => {
    try {
      const res = await api.post("/save", formData);
      alert(res.data.message);
    } catch (error) {
      console.error(error);
      alert("Error saving interaction");
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        AI-First CRM HCP Module
      </Typography>

      <Grid container spacing={3}>
        {/* Left Side */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" mb={2}>
              Log Interaction
            </Typography>

            <TextField
              fullWidth
              label="HCP Name"
              margin="normal"
              value={formData.hcp_name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  hcp_name: e.target.value,
                })
              }
            />

            <TextField
              fullWidth
              label="Interaction Type"
              margin="normal"
              value={formData.interaction_type}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  interaction_type: e.target.value,
                })
              }
            />

            <TextField
              fullWidth
              label="Date"
              margin="normal"
              value={formData.date}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  date: e.target.value,
                })
              }
            />

            <TextField
              fullWidth
              label="Attendees"
              margin="normal"
              value={formData.attendees}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  attendees: e.target.value,
                })
              }
            />

            <TextField
              fullWidth
              label="Topics Discussed"
              margin="normal"
              value={formData.topic}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  topic: e.target.value,
                })
              }
            />

            <TextField
              fullWidth
              label="Materials Shared"
              margin="normal"
              value={formData.materials_shared}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  materials_shared: e.target.value,
                })
              }
            />

            <TextField
              fullWidth
              label="Samples Distributed"
              margin="normal"
              value={formData.samples}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  samples: e.target.value,
                })
              }
            />

            <TextField
              fullWidth
              label="Sentiment"
              margin="normal"
              value={formData.sentiment}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  sentiment: e.target.value,
                })
              }
            />

            <TextField
              fullWidth
              label="Follow-up Actions"
              margin="normal"
              value={formData.follow_up}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  follow_up: e.target.value,
                })
              }
            />

            <TextField
              fullWidth
              multiline
              rows={4}
              label="Discussion Notes"
              margin="normal"
              value={formData.notes}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  notes: e.target.value,
                })
              }
            />

            <Button
              variant="contained"
              sx={{ mt: 2 }}
              onClick={saveInteraction}
            >
              Save Interaction
            </Button>
          </Paper>
        </Grid>

        {/* Right Side */}
        <Grid size={{ xs: 12, md: 4 }}>
          <AIChat
            formData={formData}
            setFormData={setFormData}
          />
        </Grid>
      </Grid>
    </Box>
  );
}

export default LogInteraction;