import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { sql } from "@/lib/db";

export async function POST(request) {
  const { email, senha } = await request.json();

  if (!email || !senha) {
    return Response.json({ erro: "Preencha todos os campos" }, { status: 400 });
  }

  const [usuario] = await sql`
    select * from usuarios where email = ${email.toLowerCase()}
  `;

  if (!usuario || !(await bcrypt.compare(senha, usuario.senha_hash))) {
    return Response.json({ erro: "Email ou senha inválidos" }, { status: 401 });
  }

  const { id, nome, tipo } = usuario;
  const token = jwt.sign({ id, tipo }, process.env.JWT_SECRET, { expiresIn: "1d" });

  return Response.json({ token, usuario: { id, nome, tipo } });
}