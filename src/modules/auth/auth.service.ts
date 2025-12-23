import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../../config/data-source";
import { User } from "./User.entity";
import { generateAccessToken, generateRefreshToken } from "./token.utils";

const userRepo = AppDataSource.getRepository(User);

export const registerUser = async (
  name: string,
  email: string,
  password: string,
  role: "user" | "admin" = "user"
) => {
  const exists = await userRepo.findOneBy({ email });
  if (exists) throw new Error("User already exists");

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = userRepo.create({
    name,
    email,
    password: hashedPassword,
    role,
  });

  await userRepo.save(user);

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
};

export const loginUser = async (email: string, password: string) => {
  const user = await userRepo.findOneBy({ email });
  if (!user) throw new Error("Email not registered");

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error("Invalid credentials");

  const payload = { id: user.id, role: user.role };

  return {
    accessToken: generateAccessToken(payload),
    refreshToken: generateRefreshToken({ id: user.id }),
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

export const refreshTokenService = (token: string) => {
  const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET!) as any;

  return {
    accessToken: generateAccessToken({
      id: decoded.id,
    }),
  };
};
