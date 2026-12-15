import jwt from "jsonwebtoken";

export function usuarioLogado(request) {
  const cabecalho = request.headers.get("authorization") || "";
  const token = cabecalho.replace("Bearer ", "");

  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return null;
  }
}
