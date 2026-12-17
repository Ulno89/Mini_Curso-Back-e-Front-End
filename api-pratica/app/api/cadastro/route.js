import bcrypt from "bcryptjs";
import { query } from "@/lib/db";

export async function POST(request) {
  // TODO: Ler nome, email e senha do corpo da requisição.

  // TODO: Validar se todos os campos foram preenchidos.

  // TODO: Converter a senha em hash com bcrypt.

  // TODO: Inserir o usuário no banco.
  // Dica: use a tabela usuarios e os campos nome, email e senha_hash.

  // TODO: Tratar email já cadastrado.

  // TODO: Retornar uma mensagem de sucesso com status 201.

  return Response.json({ mensagem: "Conta criada" }, { status: 201 });
}