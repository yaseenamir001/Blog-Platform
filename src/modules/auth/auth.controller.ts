import { Request, Response } from "express";
import { registerUser, loginUser, refreshTokenService } from "./auth.service";

export const register = async (req: Request, res: Response) => {
  try {
    const user = await registerUser(
      req.body.name,
      req.body.email,
      req.body.password
    );
    res.status(201).json(user);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const data = await loginUser(req.body.email, req.body.password);
    res.json(data);
  } catch (err: any) {
    res.status(401).json({ message: err.message });
  }
};

export const refresh = (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;
    const token = refreshTokenService(refreshToken);
    res.json(token);
  } catch {
    res.status(401).json({ message: "Invalid refresh token" });
  }
};
