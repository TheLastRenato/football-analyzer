import express from "express";

const app = express();

// Middleware básico
app.use(express.json());

// Rota de teste para verificar se a função está viva
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "API is working on Vercel!",
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV
  });
});

// Rota raiz
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Football Analyzer Bot API",
    endpoints: ["/api/health"]
  });
});

// Catch-all para qualquer outra rota
app.all("*", (req, res) => {
  res.status(200).json({
    message: "API is active. Use /api/health to check status.",
    path: req.url
  });
});

export default app;
