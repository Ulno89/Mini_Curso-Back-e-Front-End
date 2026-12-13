"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";
import "./cadastro.css";

export default function Cadastro() {
  const router = useRouter();

  async function cadastrar(e) {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(e.target));

    if (dados.senha !== dados.confirmar) {
      toast.error("As senhas não são iguais");
      return;
    }

    try {
      await api("/cadastro", dados);
      toast.success("Conta criada!");
      router.push("/login");
    } catch (erro) {
      toast.error(erro.message);
    }
  }

  return (
    <main className="cadastro">
      <section className="lado-imagem">
        <img src="/Cadastro.svg" alt="Estudante lendo um livro" />
      </section>

      <section className="lado-form">
        <h1>IFHub</h1>
        <h2>Olá, Bem-vindo</h2>

        <form className="formulario" onSubmit={cadastrar}>
          <label htmlFor="nome">Nome</label>
          <input id="nome" name="nome" placeholder="Seu nome" required />

          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="abc@email.com" required />

          <label htmlFor="senha">Senha</label>
          <input id="senha" name="senha" type="password" placeholder="Sua senha" required />

          <label htmlFor="confirmar">Confirmar Senha</label>
          <input id="confirmar" name="confirmar" type="password" placeholder="Confirmar sua senha" required />

          <p>
            Já tem uma conta? <Link href="/login">Entrar</Link>
          </p>

          <button type="submit">Criar Conta</button>
        </form>
      </section>
    </main>
  );
}