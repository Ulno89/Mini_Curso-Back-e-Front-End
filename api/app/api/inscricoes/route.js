import { sql } from "@/lib/db";
import { usuarioLogado } from "@/lib/auth";

export async function GET(request) {
  const usuario = usuarioLogado(request);
  if (!usuario) {
    return Response.json({ erro: "Faça login" }, { status: 401 });
  }

  const inscricoes = await sql`
    select evento_id from inscricoes where usuario_id = ${usuario.id}
  `;
  return Response.json(inscricoes.map((i) => i.evento_id));
}

export async function POST(request) {
  const usuario = usuarioLogado(request);
  if (!usuario) {
    return Response.json({ erro: "Faça login" }, { status: 401 });
  }

  const { eventoId } = await request.json();

  await sql`
    insert into inscricoes (evento_id, usuario_id)
    values (${eventoId}, ${usuario.id})
    on conflict do nothing
  `;

  return Response.json({ mensagem: "Inscrição realizada" }, { status: 201 });
}