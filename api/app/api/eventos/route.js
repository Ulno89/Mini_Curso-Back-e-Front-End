import { sql } from "@/lib/db";
import { usuarioLogado } from "@/lib/auth";

export async function GET() {
  const eventos = await sql`
    select id, titulo as nome, local, to_char(data, 'YYYY-MM-DD') as data
    from eventos
    order by eventos.data
  `;
  return Response.json(eventos);
}

export async function POST(request) {
  if (usuarioLogado(request)?.tipo !== "admin") {
    return Response.json({ erro: "Acesso negado" }, { status: 403 });
  }

  const { nome, local, data } = await request.json();

  if (!nome || !local || !data) {
    return Response.json({ erro: "Preencha todos os campos" }, { status: 400 });
  }

  const [evento] = await sql`
    insert into eventos (titulo, local, data)
    values (${nome}, ${local}, ${data})
    returning id, titulo as nome, local, to_char(data, 'YYYY-MM-DD') as data
  `;

  return Response.json(evento, { status: 201 });
}