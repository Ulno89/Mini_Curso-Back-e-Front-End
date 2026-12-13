const URL_API = "http://localhost:3001/api";

export async function api(rota, dados) {
  const token = localStorage.getItem("token");

  const resposta = await fetch(URL_API + rota, {
    method: dados ? "POST" : "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: dados ? JSON.stringify(dados) : undefined,
  });

  const json = await resposta.json();
  if (!resposta.ok) throw new Error(json.erro);
  return json;
}