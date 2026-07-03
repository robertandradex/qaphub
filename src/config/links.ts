import { LucideIcon } from "lucide-react";

export type SiteLink = {
  name: string;
  description: string;
  url: string;
  androidUrl?: string;
  iosUrl?: string;
  icon?: LucideIcon;
};

// Tipo especial para sub-acordeões dentro de categorias
export type AccordionGroup = {
  type: "accordion";
  id: string;
  title: string;
  subtitle: string;
  links: SiteLink[];
};

export type LinkOrGroup = SiteLink | AccordionGroup;

export const isAccordionGroup = (item: LinkOrGroup): item is AccordionGroup =>
  (item as AccordionGroup).type === "accordion";

// --- LISTA OPERACIONAL ---
export const operationalLinks: SiteLink[] = [
  {
    name: "QAP HUB IA",
    description: "IA para criar RAPs técnicos",
    url: "https://chatgpt.com/g/g-6841098f046481919bfc4c600a07fb2f-qap-hub-ia",
    androidUrl: "intent://chatgpt.com/g/g-6841098f046481919bfc4c600a07fb2f-qap-hub-ia#Intent;scheme=https;package=com.openai.chatgpt;S.browser_fallback_url=https://chatgpt.com/g/g-6841098f046481919bfc4c600a07fb2f-qap-hub-ia;end",
    iosUrl: "https://chatgpt.com/g/g-6841098f046481919bfc4c600a07fb2f-qap-hub-ia"
  },
  {
    name: "GENESIS",
    description: "Sistema de gestão operacional",
    url: "https://genesis.pm.df.gov.br/"
  },
  {
    name: "NEXUS",
    description: "Sistema de consultas",
    url: "https://nexus.pm.df.gov.br/"
  },
  {
    name: "SINESP +",
    description: "Sistema de Consultas",
    url: "https://play.google.com/store/apps/details?id=br.gov.sinespmais.mobile",
    androidUrl: "https://play.google.com/store/apps/details?id=br.gov.sinespmais.mobile",
    iosUrl: "https://apps.apple.com/br/app/sinesp/id6648793126"
  },
  {
    name: "SINESP-INFOSEG",
    description: "Sistema de consultas",
    url: "https://seguranca.sinesp.gov.br/sinesp-seguranca/login.jsf?goto=INFOSEG"
  },
  {
    name: "SINESP CIDADÃO",
    description: "Aplicativo de consultas públicas",
    url: "https://play.google.com/store/apps/details?id=br.gov.sinesp.cidadao.android",
    androidUrl: "https://play.google.com/store/apps/details?id=br.gov.sinesp.cidadao.android",
    iosUrl: "https://apps.apple.com/br/app/sinesp-cidad%C3%A3o/id768157962"
  },
  {
    name: "CORTEX",
    description: "Sistema Integrado de Consultas",
    url: "https://sso.acesso.gov.br/login?client_id=cortex.mj.gov.br&authorization_id=18efff1689f"
  },
  {
    name: "AGENTE DE CAMPO",
    description: "Sistema de consultas",
    url: "https://play.google.com/store/apps/details?id=br.gov.sinesp.agentedecampo",
    androidUrl: "https://play.google.com/store/apps/details?id=br.gov.sinesp.agentedecampo",
    iosUrl: "https://apps.apple.com/br/app/agente-de-campo/id1513040092"
  },
  {
    name: "MANDADO DE PRISÃO (BNMP)",
    description: "Consulta mandados de prisão",
    url: "https://portalbnmp.cnj.jus.br/"
  },
  {
    name: "GRUPO TELEGRAM - MANDADOS DE PRISÃO",
    description: "Canal de divulgação de MPs em aberto.",
    url: "https://t.me/+ZizR-MpmFOI2N2Mx"
  },
  {
    name: "MPDFT",
    description: "Consulta de procedimentos",
    url: "https://www.mpdft.mp.br/transparencia/index.php?item=consultaFeitos"
  },
  {
    name: "PJE / TJDFT",
    description: "Consulta pública de processos judiciais",
    url: "https://pje-consultapublica.tjdft.jus.br/"
  },
  {
    name: "SEEU",
    description: "Consulta pública de processos judiciais",
    url: "https://seeuintegra.pje.jus.br/seeu/processo/consultaPublica.do?actionType=iniciar"
  },
  {
    name: "FORAGIDOS",
    description: "Sistema de consulta foragidos do sistema penitenciário do DF",
    url: "https://foragidos.policiapenal.df.gov.br/"
  },
  {
    name: "IMEI (PCDF)",
    description: "Verificação de dispositivos móveis",
    url: "https://www.pcdf.df.gov.br/servicos/consulta-imei"
  },
  {
    name: "IMEI (ANATEL)",
    description: "Verificação de dispositivos móveis",
    url: "https://www.gov.br/anatel/pt-br/assuntos/celular-legal/consulte-sua-situacao"
  },
  {
    name: "CELULAR SEGURO",
    description: "Verificação de dispositivos móveis",
    url: "https://play.google.com/store/apps/details?id=com.celularlegal",
    androidUrl: "https://play.google.com/store/apps/details?id=com.celularlegal",
    iosUrl: "https://apps.apple.com/br/app/celular-seguro-br/id6468590483"
  },
  {
    name: "SINARM CAC",
    description: "Consulta de validade e autenticidade de documentos PF (CR, CRAF e Guia de trânsito)",
    url: "https://servicos.pf.gov.br/sisgcorp-cliente-web-externo/#/valida"
  },
  {
    name: "PORTE DE ARMA (SINARM)",
    description: "Autenticação de documentos relacionados a arma MJSP",
    url: "https://servicos.dpf.gov.br/sinarm-internet/faces/publico/confirmarAutenticidadeDocumento/confAutenticidade.seam"
  },
  {
    name: "PORTE DE ARMA EB",
    description: "Autenticação de documentos relacionados a arma EB",
    url: "https://sisgcorp.eb.mil.br/#/valida?codigo="
  },
  {
    name: "VIO",
    description: "Consultar QR Codes de documentos",
    url: "https://play.google.com/store/apps/details?id=br.gov.serpro.lince",
    androidUrl: "https://play.google.com/store/apps/details?id=br.gov.serpro.lince",
    iosUrl: "https://apps.apple.com/br/app/vio-qr-seguro/id1218953994"
  },
  {
    name: "CONSULTA CNPJ GOVBR",
    description: "Consulta de CNPJs",
    url: "https://consultacnpj.redesim.gov.br/"
  },
  {
    name: "TRANSPARÊNCIA GDF",
    description: "Portal da transparência GDF",
    url: "https://www.transparencia.df.gov.br/#/servidores/orgao"
  },
  {
    name: "TRANSPARÊNCIA FEDERAL",
    description: "Portal da transparência gov federal",
    url: "https://portaldatransparencia.gov.br/servidores/orgao?ordenarPor=orgaoSuperiorLotacaoSIAPE&direcao=asc"
  },
  {
    name: "CIOB POLÍCIA PENAL DF (TORNOZELADO)",
    description: "WhatsApp para rastrear tornozelado",
    url: "https://api.whatsapp.com/send/?phone=5561996123924&text&type=phone_number&app_absent=0"
  },
  {
    name: "CIOB POLÍCIA PENAL DF (PRESO)",
    description: "WhatsApp para consultar situação de preso",
    url: "https://api.whatsapp.com/send/?phone=5561999085474&text&type=phone_number&app_absent=0"
  },
  {
    name: "CIOB POLÍCIA PENAL GO",
    description: "WhatsApp para consultas em Goiás",
    url: "https://api.whatsapp.com/send/?phone=556296575132&text&type=phone_number&app_absent=0"
  },
  {
    name: "PLATE RECOGNIZER",
    description: "IA para reconhecimento de placas de veículos",
    url: "https://app.platerecognizer.com/image/view/1902887321-0c616db5c6/?region="
  },
  {
    name: "IDENTIFI-CAR",
    description: "Guia de identificação veicular (Chassi/Motor)",
    url: "https://pwa.fabricadeaplicativos.com.br/identifi-car#/home"
  },
];

// --- CERTIDÕES/NADA CONSTA (sub-grupo administrativo) ---
export const certidoesLinks: SiteLink[] = [
  {
    name: "NADA CONSTA TJDFT",
    description: "Certidão de nada consta TJDFT",
    url: "https://cnc.tjdft.jus.br/"
  },
  {
    name: "NADA CONSTA TRF1",
    description: "Certidão de nada consta TRF1",
    url: "https://sistemas.trf1.jus.br/certidao/#/solicitacao"
  },
  {
    name: "NADA CONSTA DCC",
    description: "Certidão de nada consta DCC",
    url: "https://sgc.dcc.pm.df.gov.br/nadaconsta/emitirCertidao.faces"
  },
];

// --- LISTA ADMINISTRATIVA ---
export const administrativeLinks: SiteLink[] = [
  {
    name: "SGPOL",
    description: "Sistema de Gestão Policial",
    url: "https://sgpol.pm.df.gov.br/"
  },
  {
    name: "SVG",
    description: "Serviço Voluntário Gratificado",
    url: "https://svg.pm.df.gov.br/"
  },
  {
    name: "SEI",
    description: "Sistema Eletrônico de Informações",
    url: "https://sip.df.gov.br/sip/login.php?sigla_orgao_sistema=GDF&sigla_sistema=SEI&infra_url=L3NlaS8="
  },
  {
    name: "INTRANET",
    description: "Portal institucional",
    url: "https://intranet.pmdf.df.gov.br/portal/"
  },
  {
    name: "REDEFINIÇÃO DE SENHA",
    description: "Recuperação de acesso aos sistemas corporativos",
    url: "https://id.pm.df.gov.br/forgot-password"
  },
  // Certidões/Nada Consta é inserido como sub-acordeão aqui (tratado no componente)
  {
    name: "DEC VIRTUAL/ISCP",
    description: "Plataforma de Ensino e Cursos Institucionais",
    url: "https://virtual.iscp.edu.br/login/?lang=pt_br"
  },
  {
    name: "GRUPO DE PERMUTAS TELEGRAM",
    description: "Grupo para permuta entre batalhões",
    url: "https://t.me/joinchat/RpVem0pSQSBH95mE"
  },
  {
    name: "CÁLCULO DE REMUNERAÇÃO",
    description: "Cálculo de Remuneração de Militares",
    url: "https://militaresdf.com.br/"
  },
  {
    name: "CALCULADORA DE PROMOÇÃO",
    description: "Calculadora de promoção com e sem redução de interstício",
    url: "https://pmdfpromocoes.streamlit.app/"
  },
  // --- INÍCIO BLOCO SAÚDE ---
  {
    name: "PORTAL SAUDE - DSAP (APP)",
    description: "Agendamento e Carteira Digital",
    url: "https://www.pm.df.gov.br/saude",
    androidUrl: "https://play.google.com/store/apps/details?id=br.gov.pmdf.saudeapp&hl=pt_BR",
    iosUrl: "https://apps.apple.com/br/app/pmdf-sa%C3%BAde/id6747361717"
  },
  {
    name: "PORTAL SAÚDE - DSAP (SITE)",
    description: "Acesso via navegador Web",
    url: "https://portalsaudepmdf.pm.df.gov.br/"
  },
  {
    name: "DSAP SAU (WHATSAPP)",
    description: "Atendimento via WhatsApp",
    url: "https://api.whatsapp.com/send/?phone=556131908072&text&type=phone_number&app_absent=0"
  },
  {
    name: "DSAP BIENAL (SOMENTE LIGAÇÃO)",
    description: "061 3190-1540",
    url: "tel:06131901540"
  },
  {
    name: "CLÍNICAS CREDENCIADAS",
    description: "Lista de clínicas conveniadas",
    url: "https://www.pm.df.gov.br/saude/clinicas"
  },
  // --- FIM BLOCO SAÚDE ---
  {
    name: "GENESIS TESTE",
    description: "Plataforma de Treinamento e Testes",
    url: "https://novogenesis.pm.df.gov.br/default.aspx"
  },
  {
    name: "DOCUMENTOS DIVERSOS",
    description: "Pasta com documentos diversos relativos ao serviço",
    url: "https://drive.google.com/drive/folders/1DocPcS12qo4NRxtr-ou07T-6NZ51aQK4?usp=drive_link"
  },
  {
    name: "CONTATOS BATALHÕES",
    description: "Contatos dos batalhões",
    url: "#contatos-ro"
  },
];

// --- LISTA TRÂNSITO ---
export const trafficLinks: SiteLink[] = [
  { name: "GUINCHO DER", description: "WhatsApp para solicitar guincho", url: "https://api.whatsapp.com/send/?phone=5561999222326&text&type=phone_number&app_absent=0" },
  { name: "GETRAN (DETRAN)", description: "Sistema de consultas", url: "https://getran.detran.df.gov.br/sna/design/index-explorer.jsp" },
  { name: "RADAR (DER)", description: "Consulta de autuações feitas pelo talonário eletrônico do DER", url: "https://radar.der.df.gov.br//" },
  { name: "SIMGT (DETRAN)", description: "Consulta de autuações feitas pelo talonário eletrônico do DETRAN", url: "https://apitalonario.detran.df.gov.br/login/" },
  {
    name: "FISCALIZAÇÃO SENATRAN",
    description: "Sistema de Consultas",
    url: "https://play.google.com/store/apps/details?id=br.gov.serpro.denatran.fiscalizacaodenatran",
    androidUrl: "https://play.google.com/store/apps/details?id=br.gov.serpro.denatran.fiscalizacaodenatran",
    iosUrl: "https://apps.apple.com/br/app/fiscaliza%C3%A7%C3%A3o-senatran/id1575788099"
  },
  { name: "AUTUA", description: "Sistema de Consultas", url: "https://play.google.com/store/apps/details?id=br.gov.serpro.gip.mobile.radarmais" },
  { name: "MBFT", description: "Manual Brasileiro de Fiscalização de Trânsito", url: "https://play.google.com/store/apps/details?id=com.mbft" },
  {
    name: "DETRAN DF",
    description: "Aplicativo oficial Detran-DF",
    url: "https://play.google.com/store/apps/details?id=br.com.mesotec.detrandf",
    androidUrl: "https://play.google.com/store/apps/details?id=br.com.mesotec.detrandf",
    iosUrl: "https://apps.apple.com/br/app/detran-df/id1526746296"
  },
  {
    name: "DETRAN GO",
    description: "Consultar veículo, IPVA e multas",
    url: "https://www.go.gov.br/servicos/servico/consultar-veiculo--ipvamultas-e-crlv",
    androidUrl: "https://play.google.com/store/apps/details?id=app.detran.go.gov.br.detran",
    iosUrl: "https://apps.apple.com/br/app/detran-go-on/id1246450732"
  },
];
