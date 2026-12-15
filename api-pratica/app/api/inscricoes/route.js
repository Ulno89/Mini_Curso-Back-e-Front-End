import { query } from "@/lib/db";
import { usuarioLogado } from "@/lib/auth";

export async function GET(request) {
  const usuario = usuarioLogado(request);
  if (!usuario) {
    return Response.json({ erro: "Faça login" }, { status: 401 });
  }

  // TODO: buscar os evento_id do usuário com uma consulta parametrizada.
  void query;

  return Response.json(
    { erro: "Exercício: implemente a consulta de inscrições" },
    { status: 501 },
  );
}

export async function POST(request) {
  const usuario = usuarioLogado(request);
  if (!usuario) {
    return Response.json({ erro: "Faça login" }, { status: 401 });
  }

  const { eventoId } = await request.json();
  void eventoId;

  // TODO: validar eventoId e inserir usando eventoId e usuario.id como parâmetros.
  // Considere evitar inscrições duplicadas com ON CONFLICT DO NOTHING.
  void query;

  return Response.json(
    { erro: "Exercício: implemente a criação da inscrição" },
    { status: 501 },
  );
}
