import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink, CheckCircle2, Mic, Brain, Clipboard, Pin, FileText, ShieldAlert } from "lucide-react";

export const DeltaAzulSection = () => {

  return (
    <section id="delta-azul" className="py-16 md:py-20 px-4 scroll-mt-20">
      <div className="container mx-auto max-w-5xl">
        <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700 shadow-lg rounded-xl overflow-hidden">
          <CardContent className="p-6 md:p-12">
            
            {/* Header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 balanced-title">
                Sua Ocorrência, Perfeita em Minutos. Conheça o Delta Azul.
              </h2>
              <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto">
                A Inteligência Artificial que transforma sua narrativa em um RAP técnico, claro e que te resguarda juridicamente.
              </p>
            </div>

            {/* NOVO CARD: SEGURANÇA DE DADOS */}
            <div className="mb-12">
              <Card className="bg-red-950/20 border-red-900/50 border">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3 text-red-400">
                    <ShieldAlert className="h-6 w-6" />
                    <h4 className="font-bold text-white">Segurança de Dados (LGPD)</h4>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    <strong>Nunca use dados reais no chat.</strong> A IA serve para estruturar a narrativa, não para arquivar o fato.
                    <br/><br/>
                    Ao ditar, substitua nomes por termos genéricos como <em>"Fulano", "Ciclano", "Autor", "Vítima"</em> e documentos por <em>"CPF 123..."</em> ou <em>"Placa XXX-0000"</em>. Deixe para colocar os dados reais e sensíveis <strong>apenas</strong> quando colar o texto final dentro do sistema oficial da corporação (Gênesis/Sinesp).
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Problem & Solution */}
            <div className="mb-12 space-y-6">
              <Card className="p-6 bg-slate-800 border-slate-700 shadow-sm border-l-4 border-red-500">
                <p className="text-slate-300 leading-relaxed text-base md:text-lg mobile-text-enhanced">
                  Fim de turno, cansaço acumulado e a obrigação de redigir uma ocorrência longa. Sabemos como é. 
                  Muitas vezes, o que aconteceu está claro na sua cabeça, mas transformar isso em um texto técnico, 
                  sem erros e que não deixe brechas é um desafio. Registros confusos ou resumidos demais podem gerar 
                  problemas. O Delta Azul nasceu para resolver isso.
                </p>
              </Card>
              <Card className="p-6 bg-blue-950/30 border-blue-900/50 border-l-4 border-blue-500">
                <p className="text-slate-300 leading-relaxed text-base md:text-lg mobile-text-enhanced">
                  Pense no Delta Azul como seu novo parceiro digital. Uma Inteligência Artificial treinada para 
                  entender a linguagem da rua. Você conversa com ele como se estivesse explicando a ocorrência para 
                  um colega de viatura, e ele faz o trabalho pesado de organizar e redigir.
                </p>
              </Card>
            </div>

            {/* How It Works */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-center text-white mb-8">Como Funciona</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 text-center bg-slate-800 border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                  <Mic className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                  <h4 className="font-semibold text-white mb-2">Narre Naturalmente</h4>
                  <p className="text-slate-300 text-sm">Conte o que aconteceu como se estivesse conversando.</p>
                </Card>
                <Card className="p-6 text-center bg-slate-800 border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                  <Brain className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                  <h4 className="font-semibold text-white mb-2">IA Organiza</h4>
                  <p className="text-slate-300 text-sm">O sistema extrai as informações e monta a redação técnica adequada.</p>
                </Card>
                <Card className="p-6 text-center bg-slate-800 border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                  <Clipboard className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                  <h4 className="font-semibold text-white mb-2">Pronto para Usar</h4>
                  <p className="text-slate-300 text-sm">Texto finalizado para copiar no sistema oficial.</p>
                </Card>
              </div>
            </div>

            {/* Examples */}
            <div className="mb-12">
              <Card className="p-6 bg-green-900/20 border-green-900/50 border-2">
                <h3 className="text-xl font-bold text-green-400 mb-6 text-center">Exemplos de Uso Prático</h3>
                <div className="space-y-6">
                  <div className="bg-slate-800 border-slate-700 p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-white mb-3">📄 Exemplo 1 - Ocorrência (entrada em domicílio)</h4>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-slate-400 mb-2"><strong>Policial:</strong></p>
                        <p className="text-sm italic bg-slate-900 p-3 rounded text-slate-300">
                          "A gente tava patrulhando no Taubaté, no Recanto das Emas, aí o cara jogou uma sacola no chão e entrou em casa."
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-400 mb-2"><strong>Delta Azul responde:</strong></p>
                        <p className="text-sm bg-blue-950/50 p-3 rounded text-slate-300">
                          "A guarnição da RP [prefixo], em patrulhamento em Taubaté, Recanto das Emas, visualizou um indivíduo que, 
                          ao perceber a aproximação da viatura, lançou ao solo uma sacola e adentrou rapidamente em sua residência."
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-800 border-slate-700 p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-white mb-3">📊 Exemplo 2 - Relatório de Serviço (O.S.)</h4>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-slate-400 mb-2"><strong>Policial:</strong></p>
                        <p className="text-sm italic bg-slate-900 p-3 rounded text-slate-300">
                          "Cumprimos OS na Praça do Relógio, das 8h às 17h. Tudo tranquilo."
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-400 mb-2"><strong>Delta Azul responde:</strong></p>
                        <p className="text-sm bg-blue-950/50 p-3 rounded text-slate-300">
                          "A guarnição do prefixo [prefixo] cumpriu a Ordem de Serviço [nº], realizando ponto fixo na Praça do Relógio 
                          das 08h às 17h. Nenhuma intercorrência foi registrada."
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-800 border-slate-700 p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-white mb-3">🚗 Exemplo 3 - Dúvida de Trânsito</h4>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-slate-400 mb-2"><strong>Policial:</strong></p>
                        <p className="text-sm italic bg-slate-900 p-3 rounded text-slate-300">
                          "Vi uma moto com o capacete solto, tipo boné. Dá pra autuar?"
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-400 mb-2"><strong>Delta Azul responde:</strong></p>
                        <p className="text-sm bg-blue-950/50 p-3 rounded text-slate-300">
                          "Sim. A conduta configura infração gravíssima, enquadramento 703-01, art. 244, I do CTB."
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* --- SEÇÃO: GUIA RÁPIDO (Checklist Fixo) --- */}
            <div className="mb-16">
              <div className="flex justify-center">
                <Card className="bg-slate-900 border border-slate-800 shadow-xl w-full max-w-4xl overflow-hidden">
                  <CardContent className="p-6 md:p-8">
                    
                    {/* Cabeçalho da Seção */}
                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-bold text-white mb-2">
                        Precisa de ajuda no RAP?
                      </h3>
                      <p className="text-slate-400">
                        Confira o checklist essencial para não esquecer nenhum detalhe importante.
                      </p>
                    </div>

                    {/* O Checklist (Agora Sempre Visível) */}
                    <div className="bg-yellow-950/20 border border-yellow-600/30 rounded-xl p-6">
                      
                      {/* Título do Checklist */}
                      <div className="flex items-center justify-center gap-2 mb-6">
                        <div className="bg-yellow-500/10 p-2 rounded-full">
                          <FileText className="h-5 w-5 text-yellow-500" />
                        </div>
                        <h4 className="text-lg font-bold text-yellow-100">
                          Guia para um RAP Completo
                        </h4>
                      </div>

                      {/* Lista de Itens */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                        <div className="space-y-3">
                          <p className="flex items-start text-slate-300 text-sm"><CheckCircle2 className="h-4 w-4 text-yellow-500 mr-2 flex-shrink-0 mt-0.5" /><span>Dados da viatura e tipo de policiamento</span></p>
                          <p className="flex items-start text-slate-300 text-sm"><CheckCircle2 className="h-4 w-4 text-yellow-500 mr-2 flex-shrink-0 mt-0.5" /><span>Local exato, data e hora do fato</span></p>
                          <p className="flex items-start text-slate-300 text-sm"><CheckCircle2 className="h-4 w-4 text-yellow-500 mr-2 flex-shrink-0 mt-0.5" /><span>Descrição detalhada da abordagem</span></p>
                          <p className="flex items-start text-slate-300 text-sm"><CheckCircle2 className="h-4 w-4 text-yellow-500 mr-2 flex-shrink-0 mt-0.5" /><span>Motivo da fundada suspeita ou flagrante</span></p>
                          <p className="flex items-start text-slate-300 text-sm"><CheckCircle2 className="h-4 w-4 text-yellow-500 mr-2 flex-shrink-0 mt-0.5" /><span>Ingresso em domicílio (autorização/filmagem?)</span></p>
                          <p className="flex items-start text-slate-300 text-sm"><CheckCircle2 className="h-4 w-4 text-yellow-500 mr-2 flex-shrink-0 mt-0.5" /><span>Busca pessoal/veicular e o que foi achado</span></p>
                        </div>
                        <div className="space-y-3">
                          <p className="flex items-start text-slate-300 text-sm"><CheckCircle2 className="h-4 w-4 text-yellow-500 mr-2 flex-shrink-0 mt-0.5" /><span>Uso de algemas (justificativa da Súmula 11)</span></p>
                          <p className="flex items-start text-slate-300 text-sm"><CheckCircle2 className="h-4 w-4 text-yellow-500 mr-2 flex-shrink-0 mt-0.5" /><span>Existência de mandado judicial (BNMP)</span></p>
                          <p className="flex items-start text-slate-300 text-sm"><CheckCircle2 className="h-4 w-4 text-yellow-500 mr-2 flex-shrink-0 mt-0.5" /><span>Qualificação completa de autor e vítima</span></p>
                          <p className="flex items-start text-slate-300 text-sm"><CheckCircle2 className="h-4 w-4 text-yellow-500 mr-2 flex-shrink-0 mt-0.5" /><span>Encaminhamentos médicos (HRC/HRG) e GAE</span></p>
                          <p className="flex items-start text-slate-300 text-sm"><CheckCircle2 className="h-4 w-4 text-yellow-500 mr-2 flex-shrink-0 mt-0.5" /><span>Autoridade policial que recebeu a ocorrência</span></p>
                          <p className="flex items-start text-slate-300 text-sm"><CheckCircle2 className="h-4 w-4 text-yellow-500 mr-2 flex-shrink-0 mt-0.5" /><span>Desfecho (APF, TCO, BOC, Liberação)</span></p>
                        </div>
                      </div>

                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Benefits */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-center text-white mb-8">Benefícios</h3>
              <div className="space-y-4">
                <Card className="p-4 bg-slate-800 border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-slate-300 mobile-benefits-enhanced">
                    ✅ <strong className="text-white">Agilidade Extrema:</strong> Reduza drasticamente o tempo gasto redigindo seus registros.
                  </p>
                </Card>
                <Card className="p-4 bg-slate-800 border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-slate-300 mobile-benefits-enhanced">
                    ✅ <strong className="text-white">Precisão Técnica:</strong> Chega de erros. A IA garante um texto limpo e profissional.
                  </p>
                </Card>
                <Card className="p-4 bg-slate-800 border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-slate-300 mobile-benefits-enhanced">
                    ✅ <strong className="text-white">Clareza e Coesão:</strong> Registros que qualquer um pode ler e entender.
                  </p>
                </Card>
                <Card className="p-4 bg-slate-800 border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-slate-300 mobile-benefits-enhanced">
                    ✅ <strong className="text-white">Resguardo Jurídico:</strong> Um registro detalhado é sua primeira linha de defesa.
                  </p>
                </Card>
              </div>
            </div>

            {/* Dica de Ouro */}
            <div className="mb-12">
              <Card className="bg-indigo-950/30 border border-indigo-500/30 shadow-lg overflow-hidden">
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="bg-indigo-500/20 p-3 rounded-full shrink-0">
                      <Pin className="h-6 w-6 text-indigo-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white leading-tight">
                        Dica de Ouro: Acesso direto pelo ChatGPT
                      </h3>
                      <p className="text-indigo-200 text-sm mt-1">
                        Não quer abrir este site toda vez? Fixe o Delta Azul no seu app.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {/* Passo 1 */}
                    <div className="flex items-start gap-3 bg-slate-900/50 p-3 rounded-lg border border-indigo-900/30">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">1</span>
                      <p className="text-slate-300 text-sm">
                        Abra o app do ChatGPT, toque no <strong>Menu</strong> e selecione <strong>"Explorar GPTs"</strong>.
                      </p>
                    </div>
                    {/* Passo 2 */}
                    <div className="flex items-start gap-3 bg-slate-900/50 p-3 rounded-lg border border-indigo-900/30">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">2</span>
                      <p className="text-slate-300 text-sm">
                        Pesquise por <strong>"Delta Azul"</strong> e selecione o oficial (ícone do detetive).
                      </p>
                    </div>
                     {/* Passo 3 */}
                    <div className="flex items-start gap-3 bg-slate-900/50 p-3 rounded-lg border border-indigo-900/30">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">3</span>
                      <p className="text-slate-300 text-sm">
                        Inicie uma conversa, toque no menu (três pontos no topo) e escolha <strong>"Manter na barra lateral"</strong>.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* CTA */}
            <div className="text-center">
              <Card className="bg-gradient-to-br from-primary to-purple-700 border-0 shadow-xl">
                <CardContent className="py-8 px-6">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    🎯 Experimente o Delta Azul Agora!
                  </h3>
                  <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
                    Acesse o Delta Azul e veja como é fácil criar documentos profissionais em minutos.
                  </p>
                  <Button 
                    size="lg" 
                    className="h-auto whitespace-normal text-center py-4 px-6 bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 text-lg font-semibold"
                    asChild
                  >
                    <a href="https://chatgpt.com/g/g-683fa0804e088191a20604d9f9e3c499-delta-azul" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
                      🚀 Experimentar o Delta Azul <ExternalLink className="ml-2 h-5 w-5" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
            
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
