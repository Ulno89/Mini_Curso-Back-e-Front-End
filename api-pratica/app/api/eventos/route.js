import { query } from "@/lib/db";
import { usuarioLogado } from "@/lib/auth";

export async function GET() {
  // TODO: buscar eventos ordenados pela data e formatar a data como YYYY-MM-DD.
  void query;

  return Response.json(
    { erro: "Exercício: implemente a consulta de eventos" },
    { status: 501 },
  );
}

export async function POST(request) {
  if (usuarioLogado(request)?.tipo !== "admin") {
    return Response.json({ erro: "Acesso negado" }, { status: 403 });
  }

  const { nome, local, data } = await request.json();
  void nome;
  void local;
  void data;

  // TODO: validar os campos e inserir evento usando parâmetros SQL.
  // Retorne o registro criado com status 201.
  void query;

  return Response.json(
    { erro: "Exercício: implemente a criação do evento" },
    { status: 501 },
  );
}
