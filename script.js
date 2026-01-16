// ───────────────── Sistema de Tradução (i18n) ─────────────────

/*
  ↓↓↓ DICIONÁRIO DE TRADUÇÕES ↓↓↓
  Cada chave representa um idioma (código ISO).
  Dentro de cada idioma, há pares "chave: valor" usados para substituir o texto no HTML.
*/
const translations = {
  // Português do Brasil (idioma padrão)
  "pt-BR": {
    localizacao: "Localização",
    endereco: "Av. Salvador Allende, 971<br>Recreio dos Bandeirantes - RJ",
    contato: "Entre em contato",
    telefone: "(99) 99999-9999",
    email: "siteteste@siteteste.com",
    horario: "Horário de funcionamento: 08:00 às 18:00",
    redes: "Redes sociais",
    instagram: "Instagram",
    facebook: "Facebook",
    youtube: "YouTube"
  },
  // Inglês (Estados Unidos)
  "en-US": {
    localizacao: "Location",
    endereco: "Av. Salvador Allende, 971<br>Recreio dos Bandeirantes - RJ",
    contato: "Contact us",
    telefone: "(99) 99999-9999",
    email: "siteteste@siteteste.com",
    horario: "Business hours: 08:00 AM to 06:00 PM",
    redes: "Social media",
    instagram: "Instagram",
    facebook: "Facebook",
    youtube: "YouTube"
  },
  // Espanhol (Espanha)
  "es-ES": {
    localizacao: "Ubicación",
    endereco: "Av. Salvador Allende, 971<br>Recreio dos Bandeirantes - RJ",
    contato: "Contáctenos",
    telefone: "(99) 99999-9999",
    email: "siteteste@siteteste.com",
    horario: "Horario de atención: 08:00 a 18:00",
    redes: "Redes sociales",
    instagram: "Instagram",
    facebook: "Facebook",
    youtube: "YouTube"
  }
};

/*
  ↓↓↓ FUNÇÃO PRINCIPAL: Muda o idioma da página ↓↓↓
  Parâmetro: lang → código do idioma (ex: "pt-BR", "en-US", "es-ES")
*/
function changeLanguage(lang) {
  // Atualiza o atributo "lang" do HTML (importante para acessibilidade e SEO)
  document.documentElement.lang = lang;

  // Seleciona todos os elementos que têm o atributo "data-i18n"
  const elements = document.querySelectorAll("[data-i18n]");

  // Percorre cada elemento e substitui seu conteúdo pelo texto traduzido
  elements.forEach(element => {
    // Obtém a chave de tradução (ex: "contato", "telefone")
    const key = element.getAttribute("data-i18n");

    // Verifica se existe tradução para essa chave no idioma selecionado
    if (translations[lang] && translations[lang][key]) {
      // Substitui o HTML interno do elemento (permite uso de <br>, etc.)
      element.innerHTML = translations[lang][key];
    }
  });
}

/*
  ↓↓↓ CONFIGURAÇÃO DOS EVENTOS DE CLIQUE NAS BANDEIRAS ↓↓↓
  Quando o DOM estiver carregado, adiciona um ouvinte de clique a cada bandeira.
*/
document.addEventListener("DOMContentLoaded", () => {
  // Seleciona todas as imagens com a classe "flag"
  const flags = document.querySelectorAll(".flag");

  // Adiciona evento de clique a cada bandeira
  flags.forEach(flag => {
    flag.addEventListener("click", () => {
      // Obtém o código do idioma armazenado no atributo "data-lang"
      const lang = flag.getAttribute("data-lang");
      // Chama a função para mudar o idioma
      changeLanguage(lang);
    });
  });

  // Define o idioma inicial como Português (BR)
  changeLanguage("pt-BR");
});