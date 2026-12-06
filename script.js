"use strict";
// CONFIGURAÇÃO: confirme o número e a programação com a operação antes de publicar.
const CONFIG = {
  // O número anterior também aparece no projeto Evolve; confirme o contato da Sugar Rush.
  whatsapp: "5541998924551", // informe DDI + DDD + número, somente dígitos
  fotos: { doces: "assets/imgprincipal/felicidade.png", salgados: "assets/imgprincipal/salgados.png", fitness: "assets/imgprincipal/fitness.png", bolos: "assets/imgprincipal/bolo.png" },
  // Preencha apenas com uma mensagem real e autorizada. Não é integração ao vivo.
  depoimentos: [
    { autorizada: true, nome: "erick TV", texto: "Os produtos são de excelente qualidade, muito bom mesmo e com um preço justo que cabe no bolso recomendo demais.", foto: "assets/imggoogle/erickTV.png", estrelas: 5 },
    { autorizada: true, nome: "Lennon Henrique", texto: "Sou fã, muita coisa boa e variedade de produtos.", foto: "assets/imggoogle/LennonHenrique.png", estrelas: 5 },
  ],
  instagramMensagem: { autorizada: true, autor: "Virginia", texto: "Genteee, sério! Que delícia! O kit festa da Sugar Rush fez TODA a diferença no aniversário! Todo mundo amou, foi um sucesso! Já quero de novo, viu? Vocês arrasaram! ❤️", quando: "agora" },
  catalogo: "https://sugarrushdocesma.jarbas.net/pt",
  categorias: {
  doces: "https://sugarrushdocesma.jarbas.net/pt/doces-do-dia_dmpg",
  salgados: "https://sugarrushdocesma.jarbas.net/pt/salgados_lp6j",
  fitness: "https://sugarrushdocesma.jarbas.net/pt/linha-fitness_0oh6"
},
  instagram: "https://www.instagram.com/sugar.rushdoces/",
  horario: "Segunda a sexta • a partir das 11h30",
  rotas: [
    { dia: 1, curto: "Seg", nome: "Segunda-feira", bairros: ["Ahú e Barreirinha"] },
    { dia: 2, curto: "Ter", nome: "Terça-feira", bairros: ["São Jorge e Tamandaré"] },
    { dia: 3, curto: "Qua", nome: "Quarta-feira", bairros: ["Osasco e Roça Grande"] },
    { dia: 4, curto: "Qui", nome: "Quinta-feira", bairros: ["Cachoeira e Barreirinha"] },
    { dia: 5, curto: "Sex", nome: "Sexta-feira", bairros: ["Roça Grande e Osasco"] },
  ],
};
const wa = (msg) =>
  CONFIG.whatsapp
    ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`
    : "";
function whatsappNaoConfigurado() {
  alert(
    "O WhatsApp da Sugar Rush ainda precisa ser configurado. Consulte o cardápio ou o Instagram.",
  );
}
const setExternal = (el, url) => {
  el.href = url || "#orcamento";
  if (url) {
    el.target = "_blank";
    el.rel = "noopener";
  } else {
    el.removeAttribute("target");
  }
};
// Evita abrir destinatário incorreto mesmo após múltiplos cliques.
document.addEventListener(
  "click",
  (e) => {
    if (!CONFIG.whatsapp && e.target.closest("[data-wa],#route-wa")) {
      e.preventDefault();
      e.stopImmediatePropagation();
      whatsappNaoConfigurado();
    }
  },
  true,
);
document
  .querySelectorAll("[data-wa]")
  .forEach((el) => setExternal(el, wa(el.dataset.wa)));
document
.querySelectorAll("[data-catalog]")
.forEach((el) => {
  const categoria = el.dataset.catalog;

  const destino =
    CONFIG.categorias[categoria] || CONFIG.catalogo;

  setExternal(el, destino);
});
document
  .querySelectorAll("[data-instagram]")
  .forEach((el) => setExternal(el, CONFIG.instagram));
const toggle = document.querySelector(".menu-toggle"),
  menu = document.getElementById("menu");
function closeMenu() {
  toggle.setAttribute("aria-expanded", "false");
  menu.classList.remove("open");
}
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") !== "true";
  toggle.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("open", open);
});
menu
  .querySelectorAll("a")
  .forEach((a) => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});
const days = document.getElementById("day-buttons"),
  result = document.getElementById("route-result");
const dayNow = Number(
  new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    weekday: "short",
  })
    .format(new Date())
    .replace(
      /Mon|Tue|Wed|Thu|Fri|Sat|Sun/g,
      (v) => ({ Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 0 })[v],
    ),
);
document.getElementById("route-hours").textContent = CONFIG.horario;
function chooseDay(route) {
  days
    .querySelectorAll("button")
    .forEach((b) =>
      b.setAttribute(
        "aria-pressed",
        String(Number(b.dataset.day) === route.dia),
      ),
    );
  result.replaceChildren();
  const title = document.createElement("h3");
  title.textContent = route.nome;
  result.append(title);
  const chips = document.createElement("div");
  chips.className = "route-chips";
  route.bairros.forEach((b) => {
    const s = document.createElement("span");
    s.textContent = b;
    chips.append(s);
  });
  if (!route.bairros.length) {
    const info = document.createElement("span");
    info.textContent = "Rota a confirmar com a equipe";
    chips.append(info);
  }
  result.append(chips);
  setExternal(
    document.getElementById("route-wa"),
    wa(
      `Olá, Sugar Rush! Gostaria de consultar a rota de ${route.nome.toLowerCase()} (${route.bairros.join(" / ")}) e a disponibilidade para pedido.`,
    ),
  );
}
CONFIG.rotas.forEach((route) => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = route.curto;
  b.dataset.day = route.dia;
  b.setAttribute("aria-label", route.nome);
  b.setAttribute("aria-pressed", "false");
  b.addEventListener("click", () => chooseDay(route));
  days.append(b);
});
chooseDay(CONFIG.rotas.find((r) => r.dia === dayNow) || CONFIG.rotas[0]);
const form = document.getElementById("quote-form");
const date = form.elements.data;
date.min = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Sao_Paulo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(new Date());
document.querySelectorAll("[data-pick]").forEach((a) =>
  a.addEventListener("click", () => {
    form.elements.produto.value = a.dataset.pick;
  }),
);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!form.reportValidity()) return;
  const f = new FormData(form);
  const d = String(f.get("data") || "");
  const dateBR = d ? d.split("-").reverse().join("/") : "A definir";
  const msg = [
    "Olá, Sugar Rush! Quero planejar um momento especial.",
    `Nome: ${f.get("nome")}`,
    `Encomenda: ${f.get("produto")}`,
    `Data: ${dateBR}`,
    `Convidados: ${f.get("convidados") || "A definir"}`,
    `Região: ${f.get("regiao") || "A definir"}`,
    `Detalhes: ${f.get("detalhes") || "A definir"}`,
    "Podem me orientar sobre disponibilidade e orçamento?",
  ].join("\n");
  if (!CONFIG.whatsapp) {
    whatsappNaoConfigurado();
    return;
  }
  window.location.href = wa(msg);
});
const share = document.getElementById("share-button"),
  status = document.getElementById("share-status");
share.addEventListener("click", async () => {
  const data = {
    title: "Sugar Rush — O sabor que encanta momentos",
    text: "Que tal compartilhar um momento especial com a Sugar Rush?",
    url:
      location.protocol === "file:"
        ? CONFIG.catalogo
        : location.href.split("#")[0],
  };
  try {
    if (navigator.share) {
      await navigator.share(data);
      status.textContent = "";
    } else if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(data.url);
      status.textContent = "Link copiado! Compartilhe com alguém especial.";
    } else {
      window.location.href =
        "https://wa.me/?text=" + encodeURIComponent(data.text + " " + data.url);
    }
  } catch (err) {
    if (err.name !== "AbortError")
      window.location.href =
        "https://wa.me/?text=" + encodeURIComponent(data.text + " " + data.url);
  }
});
document.getElementById("year").textContent = new Date().getFullYear();

// Vitrine: deixe caminhos vazios para manter as ilustrações.
document.querySelectorAll("[data-photo]").forEach((tile) => {
  const caminho = CONFIG.fotos[tile.dataset.photo];
  if (!caminho) return;
  const img = tile.querySelector("img"),
    original = img.src,
    alt = img.alt;
  img.addEventListener(
    "load",
    () => {
      if (img.getAttribute("src") === caminho) {
        tile.classList.add("has-photo");
        img.alt =
          tile.querySelector(".tile-label").textContent + " — foto do produto";
      }
    },
    { once: true },
  );
  img.addEventListener(
    "error",
    () => {
      img.src = original;
      img.alt = alt;
      tile.classList.remove("has-photo");
    },
    { once: true },
  );
  img.src = caminho;
});
const ig = CONFIG.instagramMensagem;
if (ig.autorizada && ig.autor.trim() && ig.texto.trim()) {
  document.getElementById("ig-sender").textContent = ig.autor;
  document.getElementById("ig-message").textContent = ig.texto;
  document.getElementById("ig-time").textContent = ig.quando || "Mensagem";
}
function atualizarRelogio() {
  const agora = new Date();
  document.getElementById("phone-time").textContent = new Intl.DateTimeFormat(
    "pt-BR",
    { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit" },
  ).format(agora);
  document.getElementById("phone-date").textContent = new Intl.DateTimeFormat(
    "pt-BR",
    {
      timeZone: "America/Sao_Paulo",
      weekday: "short",
      day: "numeric",
      month: "short",
    },
  ).format(agora);
}
atualizarRelogio();
setInterval(atualizarRelogio, 15000);

// Atualiza também as fotos nas demais seções.
document.querySelectorAll("[data-product-image]").forEach((img) => {
  const caminho = CONFIG.fotos[img.dataset.productImage];
  if (!caminho) return;
  const original = img.src;
  img.addEventListener(
    "load",
    () => {
      if (img.getAttribute("src") === caminho) {
        img.alt = "Foto do produto";
        const tag = img.parentElement.querySelector(".photo-tag");
        if (tag) tag.hidden = true;
      }
    },
    { once: true },
  );
  img.addEventListener(
    "error",
    () => {
      img.src = original;
    },
    { once: true },
  );
  img.src = caminho;
});

// Substitua os exemplos por comentários reais, com autorização do cliente.
CONFIG.depoimentos.forEach((d, i) => {
  const card = document.querySelector(`[data-review="${i}"]`);
  if (!card || !d.autorizada || !d.nome.trim() || !d.texto.trim()) return;
  card.querySelector(".review-name").textContent = d.nome;
  card.querySelector(".review-text").textContent = d.texto;
  const stars = Math.max(0, Math.min(5, Math.round(Number(d.estrelas) || 0)));
  card.querySelector(".review-stars").textContent =
    "★".repeat(stars) + "☆".repeat(5 - stars);
  card
    .querySelector(".review-stars")
    .setAttribute("aria-label", `${stars} de 5 estrelas`);
  const avatar = card.querySelector(".review-avatar");
  if (d.foto) {
    avatar.src = d.foto;
    avatar.addEventListener("error", () => (avatar.hidden = true), {
      once: true,
    });
  } else {
    avatar.hidden = true;
  }
});
