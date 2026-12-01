{
  const D = window.PORTFOLIO;
  const p = D.perfil;
  const $ = (id) => document.getElementById(id);

  // Escapa texto antes de colocar em HTML
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const iniciais = p.nome.split(" ").filter((w) => w.length > 2 && w[0] === w[0].toUpperCase()).map((w) => w[0]).slice(0, 2).join("");
  const projetos = D.projetos.filter((x) => x.publicado);

  const janela = (nome, conteudo) =>
    `<div class="janela-barra"><i></i><i></i><i></i><span>${esc(nome)}</span></div>${conteudo}`;
  const midia = (src, rotulo, legenda) =>
    src
      ? `<img class="midia" src="${esc(src)}" alt="${esc(legenda)}" loading="lazy">`
      : `<div class="placeholder"><b>${esc(rotulo)}</b>${esc(legenda)}</div>`;
  const tags = (lista) => `<ul class="tags">${lista.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;

  /* ---------- Perfil e links ---------- */
  $("nome").textContent = p.nome;
  $("cargo").textContent = p.cargo;
  $("titulo").textContent = p.titulo;
  $("bio").innerHTML = p.bio.map((t) => `<p>${esc(t)}</p>`).join("");
  if (p.foto) $("foto").style.backgroundImage = `url("${encodeURI(p.foto)}")`;
  else $("foto").textContent = iniciais;
  for (const id of ["link-curriculo", "btn-curriculo"]) $(id).href = p.curriculo;
  $("link-linkedin").href = p.linkedin;
  $("link-github").href = p.github;
  document.title = `${p.nome} | Portfólio`;

  /* ---------- Projetos ---------- */
  $("lista-projetos").innerHTML = projetos
    .map(
      (x) => `<article class="janela card">
        ${janela(x.id, midia(x.imagem, x.titulo, "Imagem do projeto"))}
        <div class="card-corpo">
          ${x.status ? `<span class="selo">${esc(x.status)}</span>` : ""}
          <h3>${esc(x.titulo)}</h3>
          <p>${esc(x.resumo)}</p>
          ${tags(x.stack)}
          <div class="card-acoes">
            <a class="btn btn-cheio" href="#projeto-${esc(x.id)}">Ver projeto</a>
            <a class="btn" href="${esc(x.github)}" target="_blank" rel="noopener">GitHub</a>
          </div>
        </div>
      </article>`
    )
    .join("");

  /* ---------- Habilidades ---------- */
  $("lista-habilidades").innerHTML = D.habilidades
    .map(
      (h) => `<div class="hab"><h3>${esc(h.grupo)}</h3><ul>${h.itens
        .map((i) => `<li${i === h.destaque ? ' class="foco"' : ""}>${esc(i)}</li>`)
        .join("")}</ul></div>`
    )
    .join("");

  /* ---------- Experiência e formação ---------- */
  $("lista-experiencia").innerHTML = D.experiencia
    .map((e) => `<li><h3>${esc(e.cargo)}</h3><div class="meta">${esc(e.empresa)} · ${esc(e.periodo)}</div><p>${esc(e.descricao)}</p></li>`)
    .join("");
  $("lista-formacao").innerHTML = D.formacao
    .map((f) => `<li><h3>${esc(f.curso)}</h3><div class="meta">${esc(f.instituicao)} · ${esc(f.periodo)}</div></li>`)
    .join("");

  /* ---------- Contato ---------- */
  const contatos = [
    { rotulo: "E-mail", valor: p.email, href: `mailto:${p.email}` },
    { rotulo: "LinkedIn", valor: "Leonardo Fonseca", href: p.linkedin },
    { rotulo: "GitHub", valor: p.github.replace("https://github.com/", "@"), href: p.github },
    { rotulo: "Currículo", valor: "Baixar PDF", href: p.curriculo }
  ];
  $("lista-contatos").innerHTML = contatos
    .map((c) => `<li><a href="${esc(c.href)}" target="_blank" rel="noopener"><small>${esc(c.rotulo)}</small><span>${esc(c.valor)}</span></a></li>`)
    .join("");
  $("assinatura").textContent = `${p.nome} · ${p.local} · ${new Date().getFullYear()}`;

  /* ---------- Página do projeto (rota #projeto-<id>) ---------- */
  const renderProjeto = (x) => {
    const demos = x.demos
      .map((d) => `<figure><div class="janela">${janela(d.titulo, midia(d.gif, "GIF", d.titulo))}</div>
        <figcaption><h3>${esc(d.titulo)}</h3><p>${esc(d.texto)}</p></figcaption></figure>`)
      .join("");
    const banco = x.diagrama || x.tabelas.length
      ? `<section class="secao"><h2>Modelagem do banco</h2>
          <div class="janela">${janela("diagrama.png", midia(x.diagrama, "Diagrama entidade-relacionamento", "Imagem das tabelas e relacionamentos"))}</div>
          ${x.tabelas.length ? `<ul class="tabelas">${x.tabelas.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        </section>`
      : "";
    const endpoints = x.endpoints.length
      ? `<section class="secao"><h2>Endpoints</h2><div class="scroll"><table>
          <thead><tr><th>Método</th><th>Rota</th><th>Descrição</th></tr></thead>
          <tbody>${x.endpoints
            .map((e) => `<tr><td><span class="metodo ${esc(e.metodo)}">${esc(e.metodo)}</span></td><td><code>${esc(e.rota)}</code></td><td>${esc(e.descricao)}</td></tr>`)
            .join("")}</tbody></table></div></section>`
      : "";
    const aprendi = x.aprendizados.length
      ? `<section class="secao"><h2>O que aprendi</h2><ul class="aprendi">${x.aprendizados.map((a) => `<li>${esc(a)}</li>`).join("")}</ul></section>`
      : "";

    $("view-projeto").innerHTML = `<div class="band">
      <a class="voltar" href="#projetos">← Voltar aos projetos</a>
      <div class="proj-topo">
        <h1>${esc(x.titulo)}</h1>
        ${tags(x.stack)}
        <p>${esc(x.problema)}</p>
        <div class="acoes" style="margin-top:4px">
          <a class="btn" href="${esc(x.github)}" target="_blank" rel="noopener">Código no GitHub</a>
          ${x.demo ? `<a class="btn btn-cheio" href="${esc(x.demo)}" target="_blank" rel="noopener">Ver online</a>` : ""}
        </div>
        ${x.status ? `<p class="aviso">Projeto ${esc(x.status.toLowerCase())}: imagens e textos desta página são provisórios.</p>` : ""}
      </div>
      <section class="secao"><h2>Demonstração</h2><div class="demos">${demos}</div></section>
      ${banco}${endpoints}${aprendi}
    </div>`;
    // imagens do projeto podem ser abertas pelo teclado também
    $("view-projeto").querySelectorAll("img.midia").forEach((img) => (img.tabIndex = 0));
  };

  const rota = () => {
    const h = location.hash.slice(1);
    const proj = h.startsWith("projeto-") && projetos.find((x) => x.id === h.slice(8));
    $("view-home").hidden = !!proj;
    $("view-projeto").hidden = !proj;
    if (proj) {
      renderProjeto(proj);
      document.title = `${proj.titulo} | ${p.nome}`;
      window.scrollTo(0, 0);
    } else {
      document.title = `${p.nome} | Portfólio`;
      const alvo = h && document.getElementById(h);
      if (alvo) alvo.scrollIntoView();
    }
  };
  /* ---------- Lightbox: clicar numa imagem/GIF do projeto amplia no centro ---------- */
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.hidden = true;
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Imagem ampliada");
  lb.innerHTML = `<button class="lightbox-fechar" type="button" aria-label="Fechar">✕</button>
    <figure><img alt=""><figcaption></figcaption></figure>`;
  document.body.appendChild(lb);
  const lbImg = lb.querySelector("img");
  const lbLegenda = lb.querySelector("figcaption");
  let origem = null;

  const abrirLightbox = (img) => {
    origem = img;
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbLegenda.textContent = img.alt;
    lb.hidden = false;
    document.body.classList.add("sem-rolagem");
    requestAnimationFrame(() => lb.classList.add("aberto"));
    lb.querySelector(".lightbox-fechar").focus();
  };
  const fecharLightbox = () => {
    if (lb.hidden) return;
    lb.classList.remove("aberto");
    lb.hidden = true;
    lbImg.removeAttribute("src");
    document.body.classList.remove("sem-rolagem");
    if (origem) origem.focus();
  };

  $("view-projeto").addEventListener("click", (e) => {
    const img = e.target.closest("img.midia");
    if (img) abrirLightbox(img);
  });
  $("view-projeto").addEventListener("keydown", (e) => {
    const img = e.target.closest("img.midia");
    if (img && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); abrirLightbox(img); }
  });
  // Fecha clicando fora da imagem (no fundo desfocado) ou no X
  lb.addEventListener("click", (e) => {
    if (e.target === lb || e.target.closest(".lightbox-fechar")) fecharLightbox();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") fecharLightbox(); });
  window.addEventListener("hashchange", fecharLightbox);

  window.addEventListener("hashchange", rota);
  rota();
}
