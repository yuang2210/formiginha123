function mostrar(secao) {
  const c = document.getElementById("conteudo");

  switch (secao) {
    case "inicio":
      c.innerHTML = `
        <h1>imperio romano</h1>
        <p><strong>Ideia:</strong> Um macarrão instantâneo rápido e fácil, com sachê e 400 ml de água.</p>
        <img class="imagem" src="https://external-preview.redd.it/xfKCqwDVoPYhlytv9B4oBzs81VvJhmHdSJZUKZ-odPc.jpg?width=1080&crop=smart&auto=webp&s=b1e3ef9adda9c192f2fa65a09fcb319762e09bf3" alt="miojo extremo">
      `;
      break;

    case "receita":
      c.innerHTML = `
        <h1>Modo de preparo</h1>
        <ol>
          <li>Ferva 400 ml de água.</li>
          <li>Adicione o macarrão e cozinhe por 3 minutos.</li>
          <li>Desligue o fogo e misture o sachê.</li>
          <li>Sirva e aproveite.</li>
        </ol>
      `;
      break;

    case "curiosidade":
      c.innerHTML = `
        <h1>Curiosidades</h1>
        <p>O miojo foi criado em 1958 por Momofuku Ando, no Japão.</p>
      `;
      break;

    case "contato":
      c.innerHTML = `
        <h1>Contato</h1>
        <p>Envie sugestões e receitas para:</p>
        <p><a href="mailto:miojo@extremoninja.br">miojo@extremoninja.br</a></p>
      `;
      break;

    case "men18":
      c.innerHTML = `
        <h1>Menções +18</h1>
        <p>🔞 Sites externos (abrem em nova aba):</p>
        <p>
          <a href="https://www.xvideos.com" target="_blank" rel="noopener">Xvideos</a> •
          <a href="https://www.pornhub.com" target="_blank" rel="noopener">Pornhub</a> •
          <a href="https://www.redtube.com" target="_blank" rel="noopener">Redtube</a>
        </p>
        <p class="creditos">Aviso: conteúdo adulto. Clique por sua conta e risco.</p>
      `;
      break;

    case "galeria":
      c.innerHTML = `
        <h1>Galeria</h1>
        <p>Aqui você pode colocar imagens, textos ou o que quiser.</p>
        <img class="imagem" src="https://i.imgur.com/YQz1m2C.jpeg" alt="Exemplo">
      `;
      break;

    /* EXEMPLO: adicione quantos tópicos quiser
    case "meutopico":
      c.innerHTML = `
        <h1>Meu Tópico</h1>
        <p>Coloque aqui o conteúdo do novo tópico.</p>
      `;
      break;
    */

    default:
      c.innerHTML = `<h1>Ops</h1><p>Seção não encontrada.</p>`;
  }
}