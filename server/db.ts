import mongoose from "mongoose";
import { ENV } from './_core/env';

// Definição do Schema do Usuário para MongoDB
const userSchema = new mongoose.Schema({
  openId: { type: String, required: true, unique: true },
  name: String,
  email: String,
  loginMethod: String,
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  lastSignedIn: { type: Date, default: Date.now }
});

export const User = mongoose.models.User || mongoose.model("User", userSchema);

// Função para conectar ao MongoDB
export async function connectDb() {
  const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/clinic_db";
  if (mongoose.connection.readyState === 0) {
    try {
      await mongoose.connect(uri);
      console.log("[Database] MongoDB conectado com sucesso!");
    } catch (error) {
      console.error("[Database] Erro ao conectar ao MongoDB:", error);
    }
  }
}

// Funções de auxílio para o sistema de login
export async function upsertUser(userData: any) {
  await connectDb();
  const { openId, ...updateData } = userData;
  return await User.findOneAndUpdate(
    { openId },
    { ...updateData, updatedAt: new Date(), lastSignedIn: new Date() },
    { upsert: true, new: true }
  );
}

export async function getUserByOpenId(openId: string) {
  await connectDb();
  return await User.findOne({ openId });
}
