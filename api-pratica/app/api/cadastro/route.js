import bcrypt from "bcryptjs";
import { query } from "@/lib/db";

export async function POST(request) {
  const { nome, email, senha } = await request.json();

  // TODO: validar os campos e normalizar o email antes de continuar.
  const hash = await bcrypt.hash(senha, 10);
  void hash;

  // TODO: cadastrar o usuário com query parametrizada ($1, $2, $3).
  // Use nome, email.toLowerCase() e hash como valores separados.
  // Trate email duplicado e retorne status 201 quando o cadastro funcionar.
  void query;

  return Response.json(
    { erro: "Exercício: implemente a gravação do usuário" },
    { status: 501 },
  );
}
