"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, CirclePlus } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import "./eventos.css";

export default function Eventos() {
  const router = useRouter();
  const [usuario, setUsuario] = useState(null);
  const [eventos, setEventos] = useState([]);
  const [inscritos, setInscritos] = useState([]);
  const [busca, setBusca] = useState("");
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    async function carregar() {
      try {
        const minhas = await api("/inscricoes");
        setEventos(await api("/eventos"));
        setInscritos(minhas);
        setUsuario(JSON.parse(localStorage.getItem("usuario")));
      } catch (erro) {
        toast.error(erro.message);
        router.push("/");
      }
    }
    carregar();
  }, [router]);

  async function adicionar(e) {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(e.target));

    try {
      const novo = await api("/eventos", dados);
      setEventos([...eventos, novo]);
      setAberto(false);
      toast.success("Evento adicionado!");
    } catch (erro) {
      toast.error(erro.message);
    }
  }

  async function inscrever(id) {
    try {
      await api("/inscricoes", { eventoId: id });
      setInscritos([...inscritos, id]);
      toast.success("Inscrição realizada!");
    } catch (erro) {
      toast.error(erro.message);
    }
  }

  function sair() {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
  }

  const filtrados = eventos.filter((e) =>
    e.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <main className="eventos">
      <header>
        <h1>IFHub</h1>
        <span>Bem-vindo, {usuario?.nome}</span>
        <Link href="/login" onClick={sair}><LogOut size={20} /> Sair</Link>
      </header>

      {usuario?.tipo === "admin" && (
        <button className="novo" onClick={() => setAberto(true)}>
          <CirclePlus /> Adicionar Evento
        </button>
      )}

      <div className="conteudo">
        <section>
          <div className="topo">
            <h2>Eventos Disponíveis</h2>
            <input
              placeholder="Pesquisar Evento"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>

          {filtrados.map((evento) => (
            <article key={evento.id}>
              <p>Nome: {evento.nome}</p>
              <div className="info">
                <p>Data: {evento.data.split("-").reverse().join("/")}</p>
                <p>Local: {evento.local}</p>
              </div>
              <button
                disabled={inscritos.includes(evento.id)}
                onClick={() => inscrever(evento.id)}
              >
                {inscritos.includes(evento.id) ? "Inscrito" : "Inscrever-se"}
              </button>
            </article>
          ))}
        </section>

        <img src="/eventos.svg" alt="Estudante sentado" />
      </div>

      {aberto && (
        <div className="fundo">
          <form onSubmit={adicionar}>
            <h2>Adicionar Evento</h2>
            <input name="nome" placeholder="Nome do Evento" required />
            <input name="local" placeholder="Local" required />
            <input name="data" type="date" required />
            <button type="submit">Adicionar</button>
            <button type="button" className="cancelar" onClick={() => setAberto(false)}>
              Cancelar
            </button>
          </form>
        </div>
      )}
    </main>
  );
}