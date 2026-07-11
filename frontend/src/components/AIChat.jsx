import { useState } from "react";
import { Paper, Typography, TextField, Button } from "@mui/material";
import api from "../services/api";

function AIChat({ formData, setFormData }) {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  const analyzeInteraction = async () => {
    try {
      const res = await api.post("/analyze", {
        interaction: message,
      });

      setResponse(JSON.stringify(res.data, null, 2));
      setFormData({
          ...formData,
          hcp_name: res.data.hcp_name,
          topic: res.data.topic,
          materials_shared: res.data.materials_shared,
          follow_up: res.data.follow_up,
        });
    } catch (error) {
      setResponse("Error connecting to backend");
    }
  };

  return (
    <Paper sx={{ p: 3, height: "100%" }}>
      <Typography variant="h6" gutterBottom>
        🤖 AI Assistant
      </Typography>

      <Typography variant="body2" sx={{ mb: 2 }}>
        Describe your meeting with the healthcare professional.
      </Typography>

      <TextField
        fullWidth
        multiline
        rows={8}
        label="Describe your interaction"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Example:
Met Dr. Ravi Kumar today.
Discussed diabetes medicine.
Shared one brochure.
Doctor requested another visit next week."
      />

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2 }}
        onClick={analyzeInteraction}
      >
        Analyze with AI
      </Button>

      <Typography
        sx={{
          mt: 3,
          whiteSpace: "pre-wrap",
          background: "#f5f5f5",
          p: 2,
          borderRadius: 2,
        }}
      >
        {response}
      </Typography>
    </Paper>
  );
}

export default AIChat;