// TODO 1: adicionar "use client" e os imports (Link, useRouter, toast, api)
import "./login.css";

export default function Login() {
  // TODO 2: criar o router e a função entrar

  return (
    <main className="login">
      <section className="lado-form">
        <h1>IFHub</h1>
        <h2>Boas-vindas de Volta</h2>

        <form className="formulario">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="abc@email.com" required />

          {/* TODO 3: criar o label e o input da senha */}

          {/* TODO 4: criar o botão e o link para /cadastro */}
        </form>
      </section>

      {/* TODO 5: criar a seção com a imagem login.svg */}
    </main>
  );
}