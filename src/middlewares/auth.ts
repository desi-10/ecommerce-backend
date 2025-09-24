import { Request, Response, NextFunction } from "express";
import { prisma } from "../utils/db.js";
import { verifyToken } from "../utils/jwt.js";

export async function authenticate(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: "No token" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const payload = verifyToken(token);

    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
    });
    if (!user) return res.status(401).json({ error: "Invalid token" });

    // attach to request for downstream handlers
    (req as any).userId = user.id;
    (req as any).role = user.role;

    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
}

// 🛡 authorize admin middleware
export function authorizeAdmin(
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (!(req as any).userId) {
    return res.status(401).json({ error: "No user" });
  }
  if ((req as any).role !== "ADMIN") {
    return res.status(403).json({ error: "Forbidden" });
  }
  next();
}
