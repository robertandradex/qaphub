// Define o tipo para um link
export type SiteLink = {
  name: string;
  description: string;
  url: string;
  androidUrl?: string;
  iosUrl?: string;
};

// --- LINKS OPERACIONAIS ---
export const operationalLinks: SiteLink[] = [
  { name: "DELTA AZUL", description: "IA para criar RAPs técnicos", url: "https://chatgpt.com/g/g-683fa0804e088191a20604d9f9e3c499-delta-azul" },
  { name: "GENESIS", description: "Sistema de gestão operacional", url: "https://genesis.pm.df.gov.br/" },
  { name: "NEXUS", description: "Sistema de consultas", url: "https://nexus.pm.df.gov.br/" },
  { name: "SINESP-INFOSEG", description: "Sistema de consultas", url: "https://seguranca.sinesp.gov.br/sinesp-seguranca/login.jsf?goto=INFOSEG" },
  { name: "AGENTE DE CAMPO", description: "CAD Ocorrências", url: "https://play.google.com/store/apps/details?id=br.gov.sinesp.agentedecampo" },
  { name: "MANDADO DE PRISÃO (BNMP)", description: "Consulta mandados de prisão", url: "https://portalbnmp.cnj.jus.br/" },
  { name: "FORAGIDOS", description: "Sistema de consulta foragidos do sistema penitenciário do DF", url: "https://foragidos.policiapenal.df.gov.br/" },
  { name: "MAPAS", description: "Acesso à plataforma de georeferenciamento", url: "https://mapas.pm.df.gov.br/" },
  { name: "ATENDIMENTO 190", description: "Histórico de ocorrências", url: "https://atendimento190.pm.df.gov.br/" },
  { name: "IMEI (PCDF)", description: "Verificação de dispositivos móveis", url: "https://www.pcdf.df.gov.br/servicos/consulta-imei" },
  { name: "IMEI (ANATEL)", description: "Verificação de dispositivos móveis", url: "https://www.gov.br/anatel/pt-br/assuntos/celular-legal/consulte-sua-situacao" },
  { name: "CELULAR SEGURO", description: "Verificação de dispositivos móveis", url: "https://play.google.com/store/apps/details?id=com.celularlegal" },
  { name: "PORTE DE ARMA (SINARM)", description: "Autenticação de documentos relacionados a porte de arma", url: "https://servicos.dpf.gov.br/sinarm-internet/faces/publico/confirmarAutenticidadeDocumento/confAutenticidade.seam" },
  { name: "VIO", description: "Consultar QR Codes de documentos", url: "https://play.google.com/store/apps/details?id=br.gov.serpro.lince" },
  { name: "CNPJ (REDESIM)", description: "Consulta de CNPJs", url: "https://www.gov.br/empresas-e-negocios/pt-br/redesim" },
  { name: "CIOB POLÍCIA PENAL DF (TORNOZELADO)", description: "WhatsApp para rastrear tornozelado", url: "https://api.whatsapp.com/send/?phone=5561996123924&text&type=phone_number&app_absent=0" },
  { name: "CIOB POLÍCIA PENAL DF (PRESO)", description: "WhatsApp para consultar situação de preso", url: "https://api.whatsapp.com/send/?phone=5561999085474&text&type=phone_number&app_absent=0" },
  { name: "CIOB POLÍCIA PENAL GO", description: "WhatsApp para consultas em Goiás", url: "https://api.whatsapp.com/send/?phone=556296575132&text&type=phone_number&app_absent=0" },
];

// --- LINKS ADMINISTRATIVOS ---
export const administrativeLinks: SiteLink[] = [
  { name: "SGPOL", description: "Sistema de Gestão Policial", url: "https://sgpol.pm.df.gov.br/inicio" },
  { name: "SVG", description: "Serviço Voluntário Gratificado", url: "https://svg.pm.df.gov.br/SVG/logon.jsp?sys=SVG&msgKey=" },
  { name: "SEI", description: "Sistema Eletrônico de Informações", url: "https://sip.df.gov.br/sip/login.php?sigla_orgao_sistema=GDF&sigla_sistema=SEI&infra_url=L3NlaS8=" },
  { name: "RECADASTRAMENTO DE SENHA", description: "Portal de atualização de credencial", url: "https://id.pm.df.gov.br/forgot-password" },
  { name: "CÁLCULO DE REMUNERAÇÃO", description: "Cálculo de Remuneração de Militares do Distrito Federal", url: "https://militaresdf.com.br/" },
  { name: "CALCULADORA DE PROMOÇÃO", description: "Calculadora de promoção com e sem redução de interstício", url: "https://pmdfpromocoes.streamlit.app/" },
  { name: "CLÍNICAS CREDENCIADAS", description: "Lista de clínicas conveniadas à PMDF", url: "https://portalsaudepmdf.pm.df.gov.br/dsap-clinicas-credenciadas/#espec/" },
  { name: "HOSPITAIS CREDENCIADOS", description: "Lista de hospitais conveniados à PMDF", url: "https://portalsaudepmdf.pm.df.gov.br/dsap-hospitais-credenciados/" },
  { name: "DOCUMENTOS DIVERSOS", description: "Pasta com documentos diversos relativos ao serviço", url: "https://drive.google.com/drive/folders/1lDDT0gvbX2rOTC43tZ_0Tbhfd-OGeeAy?usp=sharing" },
  { 
    name: "PORTAL SAÚDE", 
    description: "Agendamento e Carteira Digital", 
    url: "https://www.pm.df.gov.br/saude",
    androidUrl: "https://play.google.com/store/apps/details?id=br.gov.pmdf.saudeapp&hl=pt_BR",
    iosUrl: "https://apps.apple.com/br/app/pmdf-sa%C3%BAde/id6747361717"
  },
];

// --- LINKS DE TRÂNSITO ---
export const trafficLinks: SiteLink[] = [
  { name: "GUINCHO DER", description: "WhatsApp para solicitar guincho", url: "https://api.whatsapp.com/send/?phone=5561999222326&text&type=phone_number&app_absent=0" },
  { name: "GETRAN (DETRAN)", description: "Sistema de consultas", url: "https://getran.detran.df.gov.br/sna/design/index-explorer.jsp" },
  { name: "RADAR (DER)", description: "Consulta de autuações feitas pelo talonário eletrônico do DER", url: "https://radar.der.df.gov.br//" },
  { name: "TALONARIO (SGPOL)", description: "Sistema para lançamento de AIT", url: "https://talonario.pm.df.gov.br/" },
  { name: "SIMGT (DETRAN)", description: "Consulta de autuações feitas pelo talonário eletrônico do DETRAN", url: "https://apitalonario.detran.df.gov.br/login/" },
  { name: "FISCALIZAÇÃO SENATRAN", description: "Sistema de Consultas", url: "https://play.google.com/store/apps/details?id=br.gov.serpro.denatran.fiscalizacaodenatran" },
  { name: "AUTUA", description: "Sistema de Consultas", url: "https://play.google.com/store/apps/details?id=br.gov.serpro.gip.mobile.radarmais" },
  { name: "MBFT", description: "Manual Brasileiro de Fiscalização de Trânsito", url: "https://play.google.com/store/apps/details?id=com.mbft" },
];
