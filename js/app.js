/**
 * Renderização da mostra de TCCs.
 * Os textos e caminhos das imagens estão em js/dados.js.
 */
const dados = window.DADOS_SITE;

function escapar(valor) {
  return String(valor ?? '').replace(/[&<>"']/g, (caractere) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[caractere]));
}

function imagem(caminho, descricao, classe, substituto = '', posicao = '', zoom = '') {
  const src = String(caminho || '').trim();
  const estilos = [];
  if (posicao) estilos.push(`object-position:${escapar(posicao)}`);
  const valorZoom = Number(zoom);
  if (!Number.isNaN(valorZoom) && valorZoom > 0 && valorZoom !== 1) estilos.push(`transform:scale(${valorZoom})`);
  const estilo = estilos.length ? ` style="${estilos.join(';')}"` : '';
  return `<div class="image-slot ${escapar(classe)}${src ? '' : ' no-image'}">
    ${src ? `<img src="${escapar(src)}" alt="${escapar(descricao)}" loading="lazy"${estilo}>`
           : `<span class="image-placeholder" aria-hidden="true">${escapar(substituto)}</span>`}
  </div>`;
}

/**
 * Exibe as marcas em suportes independentes e proporcionais.
 * O arquivo original da logo é preservado (object-fit: contain).
 */
function logoProjeto(projeto, contexto = 'card') {
  const caminho = String(projeto.logo || '').trim();
  const classe = `logo-plate logo-plate--${escapar(projeto.id)} ${contexto === 'detalhe' ? 'logo-plate--detalhe' : ''}`;
  const marca = caminho
    ? `<img src="${escapar(caminho)}" alt="Logo do projeto ${escapar(projeto.nome)}" loading="lazy">`
    : `<span class="logo-fallback">${escapar(projeto.nome)}</span>`;
  return `<div class="${classe}">${marca}</div>`;
}

function projetoCard(projeto) {
  return `<a class="project-card" href="projeto.html?id=${encodeURIComponent(projeto.id)}" aria-label="Conhecer ${escapar(projeto.nome)}">
    <div class="project-cover tone-${escapar(projeto.cor)}">
      <span class="cover-label">TURMA ${escapar(projeto.turma)} · GRUPO ${escapar(projeto.numero)} <span aria-hidden="true">/</span> TCC 2026</span>
      ${logoProjeto(projeto)}
    </div>
    <div class="project-card-content">
      <h3>${escapar(projeto.nome)}</h3>
      <p>${escapar(projeto.resumo)}</p>
      <span class="project-card-link">Conhecer o projeto <span aria-hidden="true">↗</span></span>
    </div>
  </a>`;
}

function montarInicio() {
  document.getElementById('identificacao-turma').textContent =
    `${dados.turma.serie} · ${dados.turma.periodo} · ${dados.turma.ano}`;

  const lista = document.getElementById('lista-projetos');
  lista.innerHTML = ['A', 'B'].map((sigla) => {
    const projetosDaTurma = dados.projetos.filter((projeto) => projeto.turma === sigla);
    if (!projetosDaTurma.length) return '';
    const turma = dados.orientadores?.[sigla] || {};
    const orientador = turma.nome || projetosDaTurma[0].orientador || '';
    return `<section class="turma-project-group" aria-label="Projetos da Turma ${sigla}">
      <div class="turma-group-heading">
        <div>
          <p class="eyebrow">TRABALHOS DE CONCLUSÃO DE CURSO</p>
          <h3>Turma ${sigla}<span class="accent">.</span></h3>
        </div>
        <p>Orientação: Prof. ${escapar(orientador)}</p>
      </div>
      <div class="project-grid">${projetosDaTurma.map(projetoCard).join('')}</div>
    </section>`;
  }).join('');

  document.getElementById('logo-ds').src = dados.curso.logo;
  document.getElementById('descricao-curso').textContent = dados.curso.descricao;
  document.getElementById('link-curso').href = dados.curso.siteOficial;
  document.getElementById('nome-coordenadora').textContent = dados.coordenadora.nome || 'Nome a confirmar';
}

function integranteCard(integrante) {
  const email = String(integrante.email || '').trim();
  const contato = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)
    ? `<a class="member-email" href="mailto:${escapar(email)}">${escapar(email)}</a>` : '';

  const funcao = String(integrante.funcao || '').trim();
  return `<article class="member-card">
    ${imagem(integrante.foto, `Foto de ${integrante.nome}`, 'member-avatar', integrante.nome.substring(0, 1), integrante.posicaoFoto, integrante.zoomFoto)}
    <div class="member-info">
      <h3>${escapar(integrante.nome)}</h3>
      ${funcao ? `<p class="member-role">${escapar(funcao)}</p>` : ''}
      ${contato}
    </div>
  </article>`;
}


function demonstracao(projeto) {
  const prints = Array.isArray(projeto.prints)
    ? projeto.prints.filter(Boolean)
    : [];
  const banner = String(projeto.banner || '').trim();
  const pitch = String(projeto.pitch || '').trim();
  const youtube = /^https?:\/\/(?:www\.)?(?:youtube\.com\/embed\/|youtube-nocookie\.com\/embed\/)/i.test(pitch);
  const mp4 = /\.(mp4)(?:$|[?#])/i.test(pitch);
  const video = youtube
    ? `<div class="pitch-video">
        <iframe
          src="${escapar(pitch)}"
          title="Apresentação do projeto ${escapar(projeto.nome)}"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
        </iframe>
      </div>`
    : mp4
      ? `<div class="pitch-video">
          <video controls preload="metadata" playsinline aria-label="Apresentação do projeto ${escapar(projeto.nome)}">
            <source src="${escapar(pitch)}" type="video/mp4">
            Seu navegador não suporta a reprodução de vídeo.
          </video>
        </div>`
      : '';

  if (!prints.length && !banner && !video) return '';

  return `<section class="section container detail-demonstration">
    <div class="section-heading">
      <div>
        <p class="eyebrow">APRESENTAÇÃO</p>
        <h2>Banner e apresentação<span class="accent">.</span></h2>
      </div>
    </div>
    ${banner ? `
      <div class="project-banner-wrap">
        <img
          class="project-banner"
          src="${escapar(banner)}"
          alt="Banner do projeto ${escapar(projeto.nome)}"
          loading="lazy">
        <a class="banner-download" href="${escapar(banner)}" download>Baixar banner ↗</a>
      </div>
    ` : ''}
    ${video}
    ${prints.length
      ? `<div class="screen-grid">
          ${prints.map((foto, indice) =>
            imagem(
              foto,
              `Tela ${indice + 1} do ${projeto.nome}`,
              'screen-image',
              `Tela ${indice + 1}`
            )
          ).join('')}
        </div>`
      : ''}
  </section>`;
}


function introducaoProjeto(projeto) {
  const paragrafos = Array.isArray(projeto.introducao) ? projeto.introducao : [projeto.introducao];
  return paragrafos.filter(Boolean).map((texto) => `<p>${escapar(texto)}</p>`).join('');
}

function montarProjeto() {
  const id = new URLSearchParams(window.location.search).get('id');
  const projeto = dados.projetos.find((item) => item.id === id);
  const raiz = document.getElementById('conteudo');

  if (!projeto) {
    raiz.innerHTML = `<section class="container not-found"><h1>Projeto não encontrado.</h1>
      <p>Confira o endereço ou volte para a lista de projetos.</p>
      <a class="btn" href="index.html#projetos">Ver projetos ↗</a></section>`;
    return;
  }

  document.title = `${projeto.nome} | Mostra de TCCs 2026`;
  raiz.innerHTML = `
    <div class="container detail-nav"><a href="index.html#projetos">← Todos os projetos</a></div>
    <section class="container detail-intro">
      <div class="detail-heading">
        <p class="eyebrow">TURMA ${escapar(projeto.turma)} · GRUPO ${escapar(projeto.numero)} · TCC 2026</p>
        <h1>${escapar(projeto.nome)}<span class="accent">.</span></h1>
        <p class="detail-full-name">${escapar(projeto.nomeCompleto)}</p>
        <p class="detail-summary">${escapar(projeto.resumo)}</p>
        <p class="detail-advisor">Orientação: <strong>Prof. ${escapar(projeto.orientador || 'Não informado')}</strong></p>
      </div>
      ${logoProjeto(projeto, 'detalhe')}
    </section>

    <section class="section detail-description" aria-label="Introdução do Trabalho de Conclusão de Curso">
      <div class="container detail-text-grid">
        <div><p class="eyebrow">APRESENTAÇÃO</p><h2>Sobre o projeto<span class="accent">.</span></h2></div>
        <div class="intro-paragraphs">${introducaoProjeto(projeto)}</div>
      </div>
    </section>

    ${demonstracao(projeto)}

    <section class="section team-section">
      <div class="container">
        <div class="section-heading"><div><p class="eyebrow">EQUIPE · TURMA ${escapar(projeto.turma)} · GRUPO ${escapar(projeto.numero)}</p><h2>Integrantes<span class="accent">.</span></h2></div></div>
        <div class="team-grid">${(projeto.integrantes || []).map(integranteCard).join('')}</div>
      </div>
    </section>
    <div class="container detail-bottom"><a class="btn" href="index.html#projetos">← Voltar aos projetos</a></div>`;
}

// Retira imagens inválidas, preservando um substituto sem ícone de erro.
function observarImagens() {
  document.querySelectorAll('.image-slot img').forEach((img) => {
    img.addEventListener('error', () => { img.closest('.image-slot')?.classList.add('no-image'); img.remove(); });
  });
}

function iniciar() {
  if (!dados) return;
  document.getElementById('logo-etec').src = dados.escola.logo;
  if (document.body.dataset.pagina === 'inicio') montarInicio();
  if (document.body.dataset.pagina === 'projeto') montarProjeto();
  observarImagens();
}

iniciar();
