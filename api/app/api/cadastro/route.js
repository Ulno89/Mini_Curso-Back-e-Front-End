import bcrypt from "bcryptjs";
import { query } from "@/lib/db";

export async function POST(request) {
  const { nome, email, senha } = await request.json();

  if (!nome || !email || !senha) {
    return Response.json({ erro: "Preencha todos os campos" }, { status: 400 });
  }

  const hash = await bcrypt.hash(senha, 10);
  const novo = await query(
    `insert into usuarios (nome, email, senha_hash)
     values ($1, $2, $3)
     on conflict (email) do nothing
     returning id`,
    [nome, email.toLowerCase(), hash],
  );

  if (novo.rows.length === 0) {
    return Response.json({ erro: "Email já cadastrado" }, { status: 409 });
  }

  return Response.json({ mensagem: "Conta criada" }, { status: 201 });
}