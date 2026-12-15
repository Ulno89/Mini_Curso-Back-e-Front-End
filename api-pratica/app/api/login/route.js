import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { query } from "@/lib/db";

export async function POST(request) {
  const { email, senha } = await request.json();

  // TODO: validar os campos e buscar o usuário pelo email usando $1.
  const usuario = null;
  void email;
  void query;

  if (!usuario || !(await bcrypt.compare(senha, usuario.senha_hash))) {
    return Response.json({ erro: "Email ou senha inválidos" }, { status: 401 });
  }

  // A geração do JWT fica pronta para você conectar ao usuário consultado.
  const { id, nome, tipo } = usuario;
  const token = jwt.sign({ id, tipo }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  return Response.json({ token, usuario: { id, nome, tipo } });
}
