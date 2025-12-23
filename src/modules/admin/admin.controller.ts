import { Response } from "express";
import { AuthRequest } from "../../middleware/auth.middleware";
import { registerUser } from "../auth/auth.service";

export const createAdmin = async (req: AuthRequest, res: Response) => {
  try {
    if (req.user?.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }

    const { name, email, password } = req.body;
    const admin = await registerUser(name, email, password, "admin");
    res.status(201).json(admin);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
