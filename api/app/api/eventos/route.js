import { query } from "@/lib/db";
import { usuarioLogado } from "@/lib/auth";

export async function GET() {
  const resultado = await query(
    `select id, titulo as nome, local, to_char(data, 'YYYY-MM-DD') as data
     from eventos
     order by data`,
  );
  return Response.json(resultado.rows);
}

export async function POST(request) {
  if (usuarioLogado(request)?.tipo !== "admin") {
    return Response.json({ erro: "Acesso negado" }, { status: 403 });
  }

  const { nome, local, data } = await request.json();

  if (!nome || !local || !data) {
    return Response.json({ erro: "Preencha todos os campos" }, { status: 400 });
  }

  const resultado = await query(
    `insert into eventos (titulo, local, data)
     values ($1, $2, $3)
     returning id, titulo as nome, local, to_char(data, 'YYYY-MM-DD') as data`,
    [nome, local, data],
  );

  return Response.json(resultado.rows[0], { status: 201 });
}
