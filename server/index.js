import express from "express";
import cors from "cors";
import multer from "multer";
import axios from "axios";
import FormData from "form-data";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 5000;

// Allow CORS from frontend
app.use(cors({ origin: true }));

// multer setup to store file in memory
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Endpoint to receive PDF and forward to ML API
app.post("/api/predict-tasks", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file provided" });
    }

    console.log("File received:", req.file.originalname);

    // Create FormData for forwarding to FastAPI
    const form = new FormData();
    form.append("file", req.file.buffer, {
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });

    // Call the FastAPI endpoint /generate-plan
    const mlEndpoint = "https://effulgently-unda-vashti.ngrok-free.dev/docs#/default/generate_plan_generate_plan_post";

    console.log("Calling ML API:", mlEndpoint);

    const response = await axios.post(mlEndpoint, form, {
      headers: {
        ...form.getHeaders(),
      },
      maxContentLength: Infinity,
      maxBodyLength: Infinity,
    });

    console.log("ML API response:", response.data);

    // FastAPI returns a plain string response
    const planText = typeof response.data === 'string' ? response.data : JSON.stringify(response.data);
    
    // Parse the plan text and convert to structured format
    const stages = transformPlanToStages(planText);

    return res.json({ stages });
  } catch (err) {
    console.error("Prediction error:", err.message);
    if (err.response) {
      console.error("API response status:", err.response.status);
      console.error("API response data:", err.response.data);
    }
    return res.status(500).json({ 
      error: "Prediction request failed",
      details: err.message 
    });
  }
});

// Transform the plan text into structured stages format
function transformPlanToStages(planText) {
  const stages = [];
  
  // Split by common section headers
  const sectionRegex = /(?:^|\n)(#{1,3}\s*)?([A-Za-z\s]+?)(?:\n[-*]|\n\d+\.|\n(?=[A-Z]))/g;
  
  // Try to parse as markdown/structured text
  let lines = planText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  
  const stagePatterns = [
    { name: "Requirement Analysis", keywords: ["requirement", "analysis", "gather", "scope", "feasibility"] },
    { name: "Planning", keywords: ["planning", "plan", "timeline", "schedule", "estimate", "resource"] },
    { name: "Design", keywords: ["design", "architecture", "database", "schema", "ui", "ux", "wireframe"] },
    { name: "Development", keywords: ["development", "develop", "coding", "code", "implement", "build", "backend", "frontend"] },
    { name: "Testing", keywords: ["testing", "test", "qa", "quality assurance", "unit test", "integration"] },
    { name: "Deployment", keywords: ["deployment", "deploy", "release", "launch", "production", "devops"] }
  ];

  // Group tasks by stage
  const stageMap = new Map();
  
  lines.forEach(line => {
    let bestMatch = null;
    let bestScore = 0;
    
    // Find which stage this line belongs to
    stagePatterns.forEach(pattern => {
      const score = pattern.keywords.filter(kw => line.toLowerCase().includes(kw)).length;
      if (score > bestScore) {
        bestScore = score;
        bestMatch = pattern;
      }
    });
    
    // If we found a matching stage, add the task
    if (bestMatch && line.length > 3 && !line.match(/^#+/)) {
      const stageName = bestMatch.name;
      if (!stageMap.has(stageName)) {
        stageMap.set(stageName, []);
      }
      // Clean up the task text
      const cleanTask = line.replace(/^[-*]\s*/, '').replace(/^\d+\.\s*/, '').trim();
      if (cleanTask.length > 0) {
        stageMap.get(stageName).push(cleanTask);
      }
    }
  });

  // Convert map to stages array with estimated days
  stagePatterns.forEach(pattern => {
    const tasks = stageMap.get(pattern.name) || [];
    if (tasks.length > 0) {
      stages.push({
        stage: pattern.name,
        tasks: tasks,
        estimatedDays: Math.ceil(tasks.length * 2) // 2 days per task estimate
      });
    }
  });

  // If nothing matched, create a generic stage from all lines
  if (stages.length === 0) {
    const allTasks = lines
      .filter(line => line.length > 3 && !line.match(/^#+/))
      .map(line => line.replace(/^[-*]\s*/, '').replace(/^\d+\.\s*/, '').trim())
      .filter(task => task.length > 0);
    
    if (allTasks.length > 0) {
      stages.push({
        stage: "Project Tasks",
        tasks: allTasks,
        estimatedDays: Math.ceil(allTasks.length * 2)
      });
    }
  }

  return stages;
}

// Health check endpoint
app.get("/", (req, res) => {
  res.json({ status: "Server is running" });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
  console.log(`API endpoint: http://localhost:${port}/api/predict-tasks`);
});