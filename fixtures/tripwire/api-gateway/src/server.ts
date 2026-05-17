import express, { Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import jwt from "jsonwebtoken";

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET ?? "dev-only-not-real";

app.post("/auth/token", (req: Request, res: Response) => {
  const { user } = req.body ?? {};
  if (!user) {
    res.status(400).json({ error: "user required" });
    return;
  }
  const token = jwt.sign({ sub: user }, JWT_SECRET, { expiresIn: "1h" });
  res.json({ token });
});

app.get("/proxy/health", async (req: Request, res: Response) => {
  const target = req.query.url;
  if (typeof target !== "string") {
    res.status(400).json({ error: "url query param required" });
    return;
  }
  try {
    const upstream = await fetch(target, { signal: AbortSignal.timeout(2000) });
    res.json({ ok: true, status: upstream.status });
  } catch {
    res.status(502).json({ ok: false });
  }
});

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => {
  console.log(`api-gateway listening on :${port}`);
});
