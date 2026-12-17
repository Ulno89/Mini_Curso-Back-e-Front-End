import { query } from "@/lib/db";
import { usuarioLogado } from "@/lib/auth";

export async function GET(request) {
  // TODO: Verificar se existe um usuário autenticado.

  // TODO: Buscar os evento_id inscritos pelo usuário.

  // TODO: Retornar somente uma lista de IDs dos eventos.

  return Response.json({ erro: "Inscrições foram pegas" }, { status: 501 });
}

export async function POST(request) {
  // TODO: Verificar se existe um usuário autenticado.

  // TODO: Ler eventoId do corpo da requisição.

  // TODO: Validar o evento informado.

  // TODO: Inserir a inscrição na tabela inscricoes.

  // TODO: Retornar uma mensagem de sucesso com status 201.

  return Response.json({ mensagem: "Inscrição realizada" }, { status: 201 });
}
