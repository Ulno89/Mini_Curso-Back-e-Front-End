import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { query } from "@/lib/db";

export async function POST(request) {
  // TODO: Ler email e senha do corpo da requisição.

  // TODO: Validar se os campos foram preenchidos.

  // TODO: Buscar o usuário no banco pelo email.

  // TODO: Comparar a senha enviada com o campo senha_hash salvo.

  // TODO: Criar um token JWT com id e tipo do usuário.

  // TODO: Retornar o token e os dados públicos do usuário.

  return Response.json({ token, usuario: { id, nome, tipo } });
}
