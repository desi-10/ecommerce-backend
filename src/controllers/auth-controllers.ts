import { Request, Response } from "express";
import { asyncHandler } from "../utils/async-handler.js";
import { loginSchema, registerSchema } from "../schema/auth.js";
// import bcrypt from "bcryptjs";
import { prisma } from "../utils/db.js";
import { ApiError } from "../utils/api-error.js";

export const register = asyncHandler(async (req: Request, res: Response) => {
  const parsed = registerSchema.parse(req.body);

  const existing = await prisma.user.findUnique({
    where: { email: parsed.email },
  });

  if (existing) return new ApiError("Email already taken", 403);

  // const hashed = await bcrypt.hash(parsed.password, 10);

  const user = await prisma.user.create({
    // data: { ...parsed, password: hashed },
  });
  res.status(201).json({ id: user.id, email: user.email, name: user.name });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const parsed = loginSchema.parse(req.body);
  const user = await prisma.user.findUnique({
    where: { email: parsed.email },
  });
  if (!user) return new ApiError("Invalid credentials");

  // const ok = await bcrypt.compare(parsed.password, user.password);
  // if (!ok) return new ApiError("Invalid credentials");

  // const token = jwt.sign(
  //   { userId: user.id },
  //   process.env.JWT_SECRET || "change-me",
  //   { expiresIn: "7d" }
  // );
  const token = "";
  res.json({ token });
});
