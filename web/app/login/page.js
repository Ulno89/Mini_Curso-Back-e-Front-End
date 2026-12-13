"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";
import "./login.css";

export default function Login() {
  const router = useRouter();

  async function entrar(e) {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(e.target));

    try {
      const { token, usuario } = await api("/login", dados);
      localStorage.setItem("token", token);
      localStorage.setItem("usuario", JSON.stringify(usuario));
      router.push("/eventos");
    } catch (erro) {
      toast.error(erro.message);
    }
  }

  return (
    <main className="login">
      <section className="lado-form">
        <h1>IFHub</h1>
        <h2>Boas-vindas de Volta</h2>

        <form className="formulario" onSubmit={entrar}>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="abc@email.com" required />

          <label htmlFor="senha">Senha</label>
          <input id="senha" name="senha" type="password" placeholder="Sua senha" required />

          <button type="submit">Login</button>

          <p>
            Não tem uma conta? <Link href="/cadastro">Criar Conta</Link>
          </p>
        </form>
      </section>

      <section className="lado-imagem">
        <img src="/Login.svg" alt="Estudante correndo com mochila" />
      </section>
    </main>
  );
}