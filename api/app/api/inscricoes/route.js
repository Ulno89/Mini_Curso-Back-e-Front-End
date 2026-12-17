import { query } from "@/lib/db";
import { usuarioLogado } from "@/lib/auth";

export async function GET(request) {
  const usuario = usuarioLogado(request);
  if (!usuario) {
    return Response.json({ erro: "Faça login" }, { status: 401 });
  }

  const resultado = await query(
    "select evento_id from inscricoes where usuario_id = $1",
    [usuario.id],
  );
  return Response.json(resultado.rows.map((i) => i.evento_id));
}

export async function POST(request) {
  const usuario = usuarioLogado(request);
  if (!usuario) {
    return Response.json({ erro: "Faça login" }, { status: 401 });
  }

  const { eventoId } = await request.json();
  if (!eventoId) {
    return Response.json({ erro: "Evento inválido" }, { status: 400 });
  }

  await query(
    `insert into inscricoes (evento_id, usuario_id)
     values ($1, $2)
     on conflict do nothing`,
    [eventoId, usuario.id],
  );

  return Response.json({ mensagem: "Inscrição realizada" }, { status: 201 });
}
