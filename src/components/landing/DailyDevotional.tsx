import React, { useState, useEffect } from 'react';
import { Shield, BookOpen } from 'lucide-react';

const devotionals = [
    {
        reference: "João 15:5",
        text: "Eu sou a videira; vocês são os ramos. Se alguém permanecer em mim e eu nele, esse dará muito fruto; pois sem mim vocês não podem fazer coisa alguma.",
        reflection: "A farda te dá autoridade na terra, mas o sopro de vida e a verdadeira força vêm de Cristo. Reconheça sua total dependência dEle antes de assumir o turno. Não somos nada sem o Seu amor."
    },
    {
        reference: "Mateus 10:16",
        text: "Eu os envio como ovelhas no meio de lobos. Portanto, sejam astutos como as serpentes e sem malícia como as pombas.",
        reflection: "A rua está cheia de predadores e a maldade é real. Tenha a visão tática e a malícia policial para antecipar o perigo, mas guarde o seu coração no amor de Jesus para não se corromper com o mal que você combate."
    },
    {
        reference: "Lamentações 3:22-23",
        text: "Graças ao grande amor do Senhor é que não somos consumidos, pois as suas misericórdias são inesgotáveis. Renovam-se cada manhã.",
        reflection: "O serviço de ontem pode ter sido pesado, o estresse pode ter batido, mas hoje é um novo dia. A bondade de Deus se renova na sua vida agora. Respire fundo, deixe o passado para trás e vá em paz."
    },
    {
        reference: "Provérbios 28:1",
        text: "O ímpio foge, embora ninguém o persiga, mas os justos são corajosos como o leão.",
        reflection: "A simples presença da viatura já afugenta quem vive no erro. Exerça a sua autoridade legal com a coragem de um leão, sabendo que você é instrumento de Deus para frear a injustiça."
    },
    {
        reference: "Romanos 8:38-39",
        text: "Pois estou convencido de que nem morte nem vida... nem qualquer outra coisa na criação será capaz de nos separar do amor de Deus que está em Cristo Jesus.",
        reflection: "Nos becos mais escuros, nas ocorrências mais tensas ou nos momentos de solidão na viatura, o amor de Cristo está com você. Nenhuma treva no mundo é capaz de apagar essa luz."
    },
    {
        reference: "Miqueias 6:8",
        text: "Ele mostrou a você, ó homem, o que é bom e o que o Senhor exige: Pratique a justiça, ame a fidelidade e ande humildemente com o seu Deus.",
        reflection: "O resumo perfeito da sua missão hoje: seja implacável contra o crime praticando a justiça, seja leal aos seus irmãos de farda e à sua família, e mantenha o coração humilde diante do Criador."
    },
    {
        reference: "Salmos 144:1",
        text: "Bendito seja o Senhor, minha Rocha, que treina as minhas mãos para a guerra e os meus dedos para a batalha.",
        reflection: "O treinamento salva vidas e a técnica é fundamental, mas o escudo definitivo é o Senhor. Peça a Ele sabedoria nas decisões, precisão nas atitudes e que traga você e sua guarnição inteiros para casa."
    },
    {
        reference: "João 14:27",
        text: "Deixo-lhes a paz; a minha paz lhes dou. Não a dou como o mundo a dá. Não se perturbem os seus corações, nem tenham medo.",
        reflection: "O rádio pode gritar, o trânsito parar e a via virar um caos, mas a paz de Jesus governa o seu interior. Ancore sua mente nessa paz para agir com clareza quando a sociedade entrar em desespero."
    },
    {
        reference: "Salmos 34:18",
        text: "O Senhor está perto dos que têm o coração quebrantado e salva os de espírito abatido.",
        reflection: "Na polícia, vemos o pior da humanidade e a dor de perto. Quando uma ocorrência triste pesar na alma, lembre-se que Jesus é o bálsamo. Ele cura as feridas que a farda não esconde."
    },
    {
        reference: "Salmos 82:3-4",
        text: "Garantam justiça para os fracos e para os órfãos; mantenham os direitos dos necessitados e dos oprimidos. Livrem-nos das mãos dos ímpios.",
        reflection: "O trabalho policial é, acima de tudo, um ato de amor ao próximo. Você é a barreira entre o lobo e a ovelha. Cada atitude correta sua é um resgate e um cuidado de Deus com os inocentes."
    },
    {
        reference: "Josué 1:9",
        text: "Não fui eu que ordenei a você? Seja forte e corajoso! Não se apavore nem desanime...",
        reflection: "A coragem não é a ausência de medo — o medo é um sensor tático que te mantém vivo. A coragem é a decisão de avançar mesmo quando o rádio modula uma ocorrência de alto risco. O 'não se apavore' é um comando para manter a mente fria e o coração blindado. Lembre-se: quem te deu a missão de proteger a sociedade é o mesmo que garante a sua retaguarda em cada ocorrência."
    },
    {
        reference: "Salmos 18:30",
        text: "O caminho de Deus é perfeito; a palavra do Senhor é provada; ele é um escudo para todos os que nele confiam.",
        reflection: "No estande de tiro, você prova a sua arma; na rua, você prova a sua conduta. Mas a proteção definitiva não vem do polímero ou do aço, vem da confiança em um Deus que é escudo. Operar em integridade é a melhor forma de manter esse escudo erguido. Que sua conduta hoje seja irrepreensível, para que sua segurança seja completa."
    },
    {
        reference: "Efésios 6:13",
        text: "Portanto, tomai toda a armadura de Deus, para que possais resistir no dia mau e, havendo feito tudo, ficar firmes.",
        reflection: "O 'dia mau' na vida de um policial pode ser um confronto armado, uma emboscada ou até uma crise de desânimo com o sistema. Antes de ajustar o colete e o cinto de guarnição, revista-se de verdade e justiça. Estar 'firme' significa terminar o turno com a consciência limpa, sabendo que, apesar da pressão, você não se corrompeu nem fraquejou."
    },
    {
        reference: "Provérbios 11:14",
        text: "Não havendo sábia direção, o povo cai; mas na multidão de conselheiros há segurança.",
        reflection: "Doutrina e treinamento não são burocracia, são sobrevivência. Peça sabedoria a Deus para tomar decisões de milésimos de segundo. Ouça o seu 'canga', respeite a experiência dos antigos e nunca ache que já sabe tudo. A segurança da guarnição depende da humildade em buscar a direção certa antes de cada incursão."
    },
    {
        reference: "Isaías 41:10",
        text: "Não temas, porque eu sou contigo; não te assombres... eu te fortaleço, e te ajudo.",
        reflection: "O 'assombro' é aquele choque inicial diante do caos de uma cena de crime ou de um acidente grave. É o momento em que a humanidade por trás da farda estremece. É exatamente aí que o Senhor te fortalece. Ele te dá o equilíbrio emocional para controlar a situação e o vigor físico para suportar o peso do serviço. Você é o braço forte do Estado porque o braço dEle te sustenta."
    },
    {
        reference: "Salmos 121:8",
        text: "O Senhor protegerá a sua saída e a sua chegada, desde agora e para sempre.",
        reflection: "O momento mais crítico não é a abordagem, é a volta para casa. Sair da base em paz e chegar em casa inteiro para abraçar sua esposa e seu filho é a maior vitória de um policial. Que essa promessa te acompanhe em cada deslocamento. Que a mão de Deus guie a viatura e guarde a sua vida em todos os trajetos deste turno."
    },
    {
        reference: "Mateus 5:9",
        text: "Bem-aventurados os pacificadores, pois serão chamados filhos de Deus.",
        reflection: "Ser pacificador exige, muitas vezes, o uso legítimo da força para cessar a violência. Não confunda paz com passividade. Você entra no conflito para restaurar a ordem que o mal tentou destruir. Esse papel de restaurador da paz te aproxima do caráter de Deus. Honre essa herança hoje, agindo com firmeza contra o crime e misericórdia com o necessitado."
    },
    {
        reference: "1 Coríntios 16:13",
        text: "Estejam vigilantes, mantenham-se firmes na fé, sejam homens de coragem, sejam fortes.",
        reflection: "Vigilância é o estado mental do policial: atenção 360°, olhos nas mãos, observação do perímetro. Mas a vigilância espiritual é proteger a sua mente contra o cinismo e a amargura que a rua tenta te impor. Seja forte para carregar o fuzil, mas seja ainda mais forte para manter a fé no ser humano e no propósito da sua vocação."
    },
    {
        reference: "Salmos 34:18",
        text: "O Senhor está perto dos que têm o coração quebrantado e salva os de espírito abatido.",
        reflection: "A farda não te torna imune à dor. Ver a miséria humana e a injustiça diariamente pode abater o espírito do mais valente combatente. Se hoje o peso do serviço estiver demais, saiba que Deus está nos bancos traseiros da viatura com você. Ele entende o seu cansaço e renova as suas forças quando a sua própria reserva se esgota."
    },
    {
        reference: "Hebreus 13:6",
        text: "O Senhor é o meu ajudador, e não temerei o que me possa fazer o homem.",
        reflection: "A autoridade que você exerce é legal e legítima, mas o seu auxílio real é celestial. Quando enfrentar o desprezo daqueles que odeiam a ordem ou a ameaça daqueles que vivem no crime, lembre-se de quem é o seu verdadeiro Comandante. O homem pode tentar contra a sua farda, mas Deus guarda a sua essência e o seu destino."
    },
    {
        reference: "Provérbios 3:25-26",
        text: "Não tema o pavor repentino, nem a ruína dos ímpios quando vier, porque o Senhor será a sua segurança.",
        reflection: "O 'pavor repentino' é o susto da emboscada, o barulho do disparo que você não esperava. Nesses momentos, o treinamento assume o controle do corpo, mas a paz do Senhor assume o controle da alma. Não patrulhe em estado de paranoia, mas em estado de prontidão confiante. Se o Senhor é a sua segurança, você pode operar com clareza tática no meio da tormenta."
    },
    {
        reference: "Salmos 46:1",
        text: "Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia.",
        reflection: "Às vezes, o reforço por rádio demora, mas o socorro de Deus já está presente antes mesmo de você modular. Na angústia de uma decisão difícil ou de um confronto iminente, faça dEle a sua fortaleza. Respire fundo, conecte-se com o alto e sinta a firmeza que vem de saber que você não está lutando essa guerra sozinho."
    },
    {
        reference: "Filipenses 4:13",
        text: "Tudo posso naquele que me fortalece.",
        reflection: "Este não é um mantra de invencibilidade, mas uma declaração de resistência. Você pode suportar o frio da madrugada, o calor do sol no asfalto, a incompreensão da sociedade e o cansaço do fim do turno porque a sua bateria é recarregada por uma fonte eterna. Vá além do seu limite físico hoje, sustentado pela força que vem da sua fé."
    },
    {
        reference: "Salmos 91:11",
        text: "Porque aos seus anjos dará ordem a teu respeito, para te guardarem em todos os teus caminhos.",
        reflection: "Considere cada ocorrência encerrada sem feridos como uma escolta invisível que operou ao seu lado. Acredite na proteção que os olhos humanos não veem, mas que o coração do combatente sente. Que essa escolta de anjos cerque a sua guarnição hoje, desde a saída do batalhão até o último 'estacionado e desligado' do dia."
    },
    {
        reference: "Provérbios 10:9",
        text: "Quem anda em integridade anda seguro, mas o que perverte os seus caminhos será conhecido.",
        reflection: "Segurança policial também é jurídica e moral. Andar em integridade é a sua melhor defesa contra denúncias falsas e armadilhas do sistema. Quem faz o certo no escuro, não teme a luz do dia. Que a sua conduta na abordagem de hoje seja o seu maior escudo contra qualquer tentativa de manchar a sua honra."
    },
    {
        reference: "Salmos 27:1",
        text: "O Senhor é a minha luz e a minha salvação; de quem terei temor?",
        reflection: "A luz de Deus dissipa as trevas da dúvida e da hesitação. No patrulhamento noturno ou em áreas onde o mal parece dominar, deixe que essa luz guie o seu discernimento. Quando o Senhor é a sua salvação, o pavor perde o poder sobre as suas decisões. Opere com a cabeça erguida: você é um agente da luz no meio da escuridão."
    },
    {
        reference: "João 14:27",
        text: "Deixo-lhes a paz; a minha paz lhes dou... Não se perturbem os seus corações, nem tenham medo.",
        reflection: "O mundo exterior pode estar em guerra, mas o seu cockpit interno deve estar em paz. A ansiedade é inimiga da precisão. Receba a paz de Jesus para que, no momento do disparo ou da negociação, sua mão não trema e sua mente não falhe. Controle o seu interior para poder dominar o cenário exterior."
    },
    {
        reference: "Salmos 143:8",
        text: "Faze-me saber o caminho por que devo andar, pois a ti levanto a minha alma.",
        reflection: "Antes de cada abordagem, peça essa orientação rápida: 'Senhor, guia meus passos agora'. Que Ele te dê a percepção de onde está o perigo oculto e qual a melhor estratégia para preservar vidas. Levantar a alma a Deus antes de desembarcar da viatura é a melhor 'breve instrução' que você pode receber."
    },
    {
        reference: "2 Tessalonicenses 3:3",
        text: "Mas fiel é o Senhor, que vos confirmará e guardará do maligno.",
        reflection: "O mal que você combate na rua é real e espiritual. Existe uma maldade que vai além do crime. Mas a fidelidade de Deus é a sua garantia de proteção contra o 'maligno'. Que esse turno seja marcado pela confirmação da sua vocação e pelo livramento de todo mal, visível e invisível, que cruzar o seu caminho."
    },
    {
        reference: "Salmos 4:8",
        text: "Em paz me deito e logo adormeço, pois só tu, Senhor, me fazes viver em segurança.",
        reflection: "Ao final do serviço, tire o peso do equipamento e o peso das ocorrências. Deite-se com a sensação do dever cumprido. O sono do justo é o descanso de quem lutou o bom combate. Descanse agora, pois o Senhor continua vigiando a cidade enquanto você recupera suas forças para o próximo turno. Amanhã tem mais, e Ele estará lá novamente."
    },
    // PEGADA HISTÓRICA
    {
        reference: "Juízes 7:7 / A Seleção dos Trezentos",
        text: "Com os trezentos homens que lamberam a água eu os libertarei e entregarei os midianitas nas suas mãos.",
        reflection: "Historicamente, o exército de Gideão foi reduzido de milhares para apenas trezentos. O critério de escolha foi puramente tático: enquanto a maioria baixou a guarda para beber água, os escolhidos beberam sem tirar os olhos do horizonte e com a mão na arma. Racionalmente, a lição aqui é sobre prontidão constante. No seu serviço de hoje, a quantidade de homens na viatura importa menos do que a qualidade da atenção de cada um. O mal aproveita o momento em que o sentinela relaxa. Seja como um dos trezentos: cumpra suas necessidades básicas, mas nunca tire os olhos da linha de frente. Deus escolhe os vigilantes para entregar a vitória."
    },
    {
        reference: "Neemias 4:18 / A Reconstrução sob Cerco",
        text: "Cada um dos construtores trazia a sua espada à cintura enquanto trabalhava.",
        reflection: "Na reconstrução dos muros de Jerusalém, os trabalhadores enfrentavam constantes ameaças de ataques vizinhos. Eles criaram um sistema onde a ferramenta de trabalho e a arma de defesa eram inseparáveis. Teologicamente, isso nos ensina que o trabalho de um policial é uma forma de serviço a Deus, mas que exige vigilância armada. Você constrói a paz na sociedade, mas traz a justiça na cintura. Não veja sua arma como um peso, mas como a ferramenta necessária para que a obra da paz continue. Trabalhe para o bem da cidade, mas esteja pronto para a defesa em qualquer segundo do seu turno."
    },
    {
        reference: "1 Samuel 17:45 / O Confronto de Davi",
        text: "Você vem contra mim com espada, com lança e com dardo, mas eu vou contra você em nome do Senhor dos Exércitos.",
        reflection: "A história de Davi e Golias é frequentemente vista apenas como um milagre, mas racionalmente foi uma vitória da estratégia sobre a força bruta. Davi não tentou lutar como o gigante; ele usou sua habilidade e a distância a seu favor. Espiritualmente, ele sabia que a autoridade não vinha do tamanho da lança, mas de quem o enviou. Na rua, você encontrará criminosos que parecem ter vantagem ou que não respeitam nada. Lembre-se que você não vai sozinho; você representa a ordem e a autoridade divina. Use sua técnica com inteligência e confie que o Senhor dos Exércitos guia sua mão contra o gigante da injustiça."
    },
    {
        reference: "Josué 6:20 / A Queda das Muralhas",
        text: "O povo gritou, e as trombetas ressoaram. Ao som das trombetas... o muro caiu.",
        reflection: "Jericó era uma cidade considerada impossível de ser invadida devido às suas muralhas maciças. Historicamente, cercos levavam meses, mas a queda de Jericó foi um exemplo de paciência e obediência a um plano superior. Racionalmente, há problemas e quadrilhas que parecem muros intransponíveis. À vezes, o trabalho parece repetitivo e sem resultados imediatos, como as voltas que o exército dava ao redor da cidade. Mas a perseverança no protocolo correto, aliada à fé no comando de Deus, derruba qualquer barreira. Não desanime se o muro ainda está de pé; continue cumprindo sua missão com disciplina, pois a vitória virá no momento certo."
    },
    {
        reference: "2 Reis 6:17 / A Visão dos Cavalos de Fogo",
        text: "O Senhor abriu os olhos do rapaz, e ele viu as colinas cheias de cavalos e carros de fogo ao redor de Eliseu.",
        reflection: "Eliseu e seu servo estavam cercados por um exército inimigo. Enquanto o servo entrou em pânico ao ver apenas o perigo visível, Eliseu estava calmo porque enxergava a retaguarda invisível. Racionalmente, o medo muitas vezes surge porque focamos apenas no que os olhos veem (número de suspeitos, área hostil). Espiritualmente, peça a Deus hoje que 'abra os seus olhos'. Saiba que existe um apoio espiritual que acompanha a sua viatura. Você nunca entra em uma ocorrência sozinho. Essa consciência traz uma calma tática que nenhum treinamento humano consegue dar por completo."
    },

    // PEGADA TEOLÓGICA
    {
        reference: "Romanos 13:4 / O Ministro da Justiça",
        text: "Pois ela é serva de Deus para o seu bem. Mas, se você praticar o mal, tenha medo, pois ela não porta a espada sem motivo.",
        reflection: "Teologicamente, o policial é descrito como um 'ministro de Deus'. Sua função não é apenas um emprego, é uma vocação para frear a maldade no mundo. A 'espada' citada é o seu armamento, e o texto diz claramente que ela tem um motivo: punir o erro e proteger o bem. Racionalmente, isso traz uma responsabilidade enorme sobre como você usa sua força. Se você é um servo de Deus no serviço, sua conduta deve ser justa e sua palavra deve ser verdadeira. Honre a autoridade que lhe foi dada lá no alto, tratando o cidadão com dignidade e o criminoso com a firmeza da lei."
    },
    {
        reference: "Gênesis 1:27 / A Dignidade do Próximo",
        text: "Criou Deus o homem à sua imagem, à imagem de Deus o criou.",
        reflection: "Esta é a base teológica para todo o seu trabalho. Racionalmente, se toda pessoa — inclusive aquela que você aborda ou prende — carrega a imagem de Deus, o seu tratamento deve ser profissional e respeitoso. O crime que a pessoa cometeu deve ser combatido com rigor, mas a humanidade dela deve ser preservada. Entender isso evita que você se torne amargo ou violento sem necessidade. Ser um policial cristão é saber separar o pecado do pecador: combata o crime com toda a sua força, mas nunca se esqueça de que você lida com vidas que têm um valor eterno para o Criador."
    },
    {
        reference: "Provérbios 21:15 / O Prazer na Justiça",
        text: "Quando se faz justiça, o justo se alegra, mas os malfeitores se apavoram.",
        reflection: "Teologicamente, a justiça é um atributo de Deus. Quando você realiza uma prisão correta ou impede um crime, você está refletindo esse atributo. Racionalmente, a sensação de dever cumprido ao final de uma ocorrência bem resolvida é o que sustenta a sua saúde mental. O pavor do malfeitor é a confirmação de que a ordem foi reestabelecida. Não busque a alegria em aplausos da sociedade, mas na certeza de que você agiu conforme a lei dos homens e a vontade de Deus. Que o seu dia hoje seja marcado por essa alegria silenciosa de quem fez o que é certo."
    },
    {
        reference: "Miqueias 6:8 / O Equilíbrio da Atuação",
        text: "O que o Senhor exige de você? Pratique a justiça, ame a fidelidade e ande humildemente com o seu Deus.",
        reflection: "Aqui temos o plano de ação completo para o seu turno. Praticar a justiça é a sua função técnica nas ruas. Amar a fidelidade é a sua lealdade ao seu parceiro de equipe e ao seu juramento. Andar humildemente é reconhecer que, apesar do poder que a farda te dá, você ainda é um homem dependente de Deus. Racionalmente, o policial arrogante toma decisões ruins e comete erros. O policial humilde escuta, observa e aprende. Mantenha esse equilíbrio hoje: seja forte contra o crime, leal aos seus irmãos e humilde perante o Senhor."
    },
    {
        reference: "Salmos 82:3 / A Defesa dos Indefesos",
        text: "Garantam justiça para os fracos e para os órfãos; mantenham os direitos dos necessitados e dos oprimidos.",
        reflection: "Teologicamente, Deus tem um olhar especial para as vítimas. O seu trabalho é a resposta direta de Deus para o grito de socorro de quem não pode se defender. Racionalmente, o policiamento serve para equilibrar as forças na sociedade, onde o mais forte tenta oprimir o mais fraco. Quando você entra em cena, o jogo vira. Sinta o peso dessa missão: você é o braço protetor que Deus usa na terra. Que essa consciência guie sua motivação hoje: você está ali pelos fracos, para que eles tenham voz e segurança através da sua presença."
    },

    // PEGADA ESPIRITUAL
    {
        reference: "João 14:27 / Calma na Tormenta",
        text: "Deixo-lhes a paz; a minha paz lhes dou. Não a dou como o mundo a dá. Não se perturbem nem tenham medo.",
        reflection: "Espiritualmente, a paz de Jesus não é a ausência de problemas, mas a calma no meio deles. Racionalmente, um policial calmo decide melhor do que um policial apavorado. No meio de uma ocorrência tensa, com sirenes, gritos e rádio falando, existe um lugar de silêncio dentro de você onde Deus habita. Busque esse lugar. Não deixe que o caos da rua invada o seu coração. Se você mantiver sua mente em paz com Deus, terá o controle necessário sobre as suas mãos e palavras para resolver qualquer crise com clareza e segurança."
    },
    {
        reference: "Salmos 23:4 / O Vale da Sombra",
        text: "Mesmo quando eu andar por um vale de trevas e morte, não temerei perigo algum, pois tu estás comigo.",
        reflection: "Para quem trabalha na segurança, o 'vale da sombra da morte' pode ser uma viela escura, uma abordagem de alto risco ou o patrulhamento em áreas conflagradas. Espiritualmente, a promessa não é de que o vale deixará de ser perigoso, mas de que você não estará sozinho nele. Racionalmente, saber que você tem um apoio espiritual te permite operar com mais coragem e menos ansiedade. O medo é uma ferramenta de sobrevivência, mas o pavor é um inimigo. Deixe o medo te manter alerta, mas deixe a presença de Deus te manter firme. Ele caminha com você em cada incursão."
    },
    {
        reference: "Salmos 91:11 / A Escolta Invisível",
        text: "Porque aos seus anjos dará ordem a teu respeito, para te guardarem em todos os teus caminhos.",
        reflection: "Espiritualmente, cremos em uma proteção que vai além do colete à prova de balas. Racionalmente, muitas vezes escapamos de situações por milésimos de segundo ou por decisões que nem sabemos explicar. Chame isso de 'instinto' ou 'sorte', mas teologicamente sabemos que é a guarda de Deus. Antes de sair no patrulhamento, peça que essa escolta acompanhe a sua viatura. Que os olhos de Deus vejam o que os seus não veem e que a mão dEle desvie o perigo antes que ele chegue a você. Vá com fé, mas mantenha a técnica: Deus guarda o caminho do homem que vigia."
    },
    {
        reference: "Isaías 40:31 / Renovação de Energia",
        text: "Mas os que esperam no Senhor renovam as suas forças. Voam alto como águias; correm e não se cansam.",
        reflection: "O serviço policial é exaustivo, física e mentalmente. Racionalmente, o cansaço acumulado gera erros de julgamento e perda de reflexo. Espiritualmente, existe uma fonte de energia que não vem do café ou do descanso físico, mas da conexão com o Criador. Quando você se sentir 'no limite' no meio da escala, tire um segundo para respirar e elevar o pensamento a Deus. Peça que Ele renove o seu vigor. Como uma águia que aproveita as correntes de ar para subir sem bater as asas, aprenda a usar a força de Deus para superar o cansaço do turno."
    },
    {
        reference: "Salmos 4:8 / O Descanso do Guerreiro",
        text: "Em paz me deito e logo adormeço, pois só tu, Senhor, me fazes viver em segurança.",
        reflection: "Muitos policiais sofrem com a insônia por causa da adrenalina e das cenas pesadas que veem. Racionalmente, o sono é vital para a recuperação do organismo e para a prontidão do dia seguinte. Espiritualmente, conseguir dormir é um ato de confiança. Significa que você entregou a cidade e a sua vida nas mãos de quem nunca dorme. Ao chegar em casa, descarregue sua arma no cofre e descarregue suas preocupações nos pés de Deus. Você fez o seu melhor. Agora, deixe que o Senhor vigie enquanto você descansa. O sono tranquilo é um presente para quem combate o bom combate."
    },

    // PEGADA RACIONAL
    {
        reference: "Provérbios 22:3 / Antecipação do Perigo",
        text: "O prudente antecipa o perigo e toma precauções; o ingênuo avança às cegas e sofre as consequências.",
        reflection: "Racionalmente, a base da segurança policial é a antecipação. É saber ler o ambiente, os sinais de perigo e a linguagem corporal antes de um ataque acontecer. Historicamente, os guerreiros que sobreviviam não eram apenas os mais fortes, mas os que tinham a percepção mais apurada. Espiritualmente, Deus te deu a razão como uma ferramenta de defesa. Não ignore os alertas que sua mente te dá. Ser prudente não é ser medroso; é ser profissional. No seu serviço de hoje, avalie cada ângulo, verifique cada suspeita e tome precauções. Honre a vida que Deus te deu sendo um operador inteligente e cauteloso."
    },
    {
        reference: "Tiago 1:19 / O Controle da Reação",
        text: "Sejam todos prontos para ouvir, tardios para falar e tardios para irar-se.",
        reflection: "Racionalmente, o controle emocional é a habilidade mais importante em uma ocorrência. Se você se deixa levar pela ira, sua capacidade de raciocinar taticamente cai drasticamente e você comete erros que podem ser fatais ou gerar punições. Historicamente, os mestres da estratégia sempre foram aqueles que mantinham a calma sob pressão. Espiritualmente, a mansidão é um sinal de força, não de fraqueza. Ouvir mais e falar menos te permite coletar mais informações antes de agir. No turno de hoje, domine seus impulsos. Mantenha a cabeça fria para que suas mãos e sua voz sejam instrumentos de ordem, e não de confusão."
    },
    {
        reference: "Eclesiastes 9:10 / Excelência no Dever",
        text: "Tudo o que a sua mão encontrar para fazer, faça-o com todo o seu empenho.",
        reflection: "Racionalmente, a mediocridade no serviço policial custa vidas. Fazer as coisas 'de qualquer jeito' atrai o erro. Historicamente, a disciplina de unidades de elite era o que as diferenciava no campo de batalha. Espiritualmente, o seu trabalho é um culto a Deus. Abordar com técnica, preencher o relatório com precisão e manter o equipamento limpo são formas de glorificar ao Senhor. Faça o seu melhor hoje, não para agradar ao comando, mas porque você é um profissional de excelência. Que o seu empenho seja a sua marca e a sua maior segurança."
    },
    {
        reference: "Provérbios 25:28 / A Defesa da Mente",
        text: "Como a cidade com os muros derrubados, assim é quem não sabe dominar-se.",
        reflection: "Na antiguidade, uma cidade sem muros era um convite para a invasão e o saque. Racionalmente, o seu autocontrole é o seu muro de proteção. Se um criminoso consegue te tirar do sério com palavras ou provocações, ele derrubou seu muro e agora controla a situação. Espiritualmente, o domínio próprio é um fruto da presença de Deus em nós. Não permita que as ofensas da rua entrem na sua mente e destruam sua paz. Mantenha seus muros erguidos através da disciplina e da paciência. Quem domina a si mesmo é capaz de dominar qualquer crise externa."
    },
    {
        reference: "Provérbios 27:17 / A Parceria Tática",
        text: "Como o ferro com o ferro se afia, assim o homem ao seu amigo.",
        reflection: "Racionalmente, o seu parceiro de equipe é o seu maior recurso de sobrevivência. Vocês precisam estar em sintonia, corrigindo e aprimorando um ao outro. Historicamente, a força das formações de combate vinha da união entre os guerreiros. Espiritualmente, Deus nos criou para vivermos em comunidade. Não patrulhe como um 'lobo solitário'. Aceite as observações do seu parceiro e dê orientações que o ajudem a ser melhor. Um policial afia o outro através do conselho, da correção e do apoio. Que hoje a sua guarnição seja como ferro afiado, pronta para o serviço e protegida pela união."
    },
    // PEGADA HISTÓRICA
    {
        reference: "1 Crônicas 12:8 / Os Guerreiros de Face de Leão",
        text: "Eram guerreiros corajosos, prontos para a batalha... seus rostos eram como rostos de leões, e eles eram tão velozes como gazelas nos montes.",
        reflection: "Historicamente, os guerreiros de Gade eram conhecidos pela sua dualidade: a agressividade controlada do leão e a agilidade da gazela. Racionalmente, ser polícia exige essa mesma combinação. O 'rosto de leão' é a sua postura de autoridade e comando que impõe respeito e dissuade o crime. A 'velocidade da gazela' é a sua capacidade de resposta rápida e técnica. Espiritualmente, Deus te chama para ser forte, mas sem perder a sensibilidade de agir no tempo certo. Que hoje a sua presença na rua seja firme como a de um leão, mas que sua mente seja ágil para identificar a melhor saída para cada crise."
    },
    {
        reference: "2 Samuel 23:20 / O Combate no Inverno",
        text: "Benaia... desceu a uma cova e matou um leão num dia de neve.",
        reflection: "Esta passagem registra um dos feitos mais impressionantes da guarda pessoal do Rei Davi. Racionalmente, lutar contra um leão já é difícil; fazer isso dentro de uma cova e sob neve (terreno escorregadio e frio) é o auge do desafio operacional. A lição histórica aqui é sobre a superação das condições adversas. No seu turno, haverá dias de 'neve': cansaço, chuva, falta de recursos ou problemas pessoais. O guerreiro de verdade não escolhe o terreno para ser excelente. Peça a Deus hoje a resiliência de Benaia, para que, independentemente das dificuldades externas, você cumpra sua missão com vitória e honra."
    },
    {
        reference: "Salmos 127:1 / O Sentinela da Cidade",
        text: "Se o Senhor não guardar a cidade, em vão vigia a sentinela.",
        reflection: "Na antiguidade, a sentinela era a única barreira entre a segurança da população e o massacre por invasores noturnos. Racionalmente, o policial é a sentinela moderna. Sua vigilância é o que permite o funcionamento da sociedade. Mas o texto traz uma humildade teológica necessária: o esforço humano tem limite. Você faz a ronda, observa as mãos, checa os veículos, mas é Deus quem dá o livramento final. Trabalhe com 100% de atenção, como se tudo dependesse de você, mas descanse no fato de que o Guarda de Israel está cobrindo os seus pontos cegos."
    },
    {
        reference: "Ester 4:14 / O Propósito do Momento",
        text: "Quem sabe se não foi para uma conjuntura como esta que você foi elevado à posição que ocupa?",
        reflection: "Historicamente, Ester foi colocada em uma posição de poder para salvar seu povo em um momento crítico. Racionalmente, sua presença na Polícia Militar não é fruto do acaso ou apenas de um concurso aprovado. Há ocorrências que só você poderá resolver com a sua calma ou a sua palavra específica. Espiritualmente, veja cada turno como um agendamento divino. Talvez você seja o único representante da ordem e do amor de Deus que uma vítima verá hoje. Assuma seu posto com a dignidade de quem sabe que foi convocado para este momento exato da história da sua cidade."
    },
    // PEGADA TEOLÓGICA
    {
        reference: "Provérbios 24:12 / A Omissão sob Julgamento",
        text: "Se você disser: 'Não sabíamos de nada!', não o perceberá aquele que pesa os corações?",
        reflection: "Teologicamente, Deus é o juiz de todas as intenções. Racionalmente, no trabalho policial, a omissão pode ser tão perigosa quanto o erro. Ver uma injustiça e 'fingir que não viu' para evitar problemas corrói o caráter do homem. Ser justo exige coragem para agir quando é mais fácil se calar. Peça a Deus hoje integridade total. Que sua motivação não seja apenas o cumprimento da lei dos homens, mas a prestação de contas ao Senhor que pesa o seu coração em cada abordagem. A verdadeira segurança vem de saber que você fez o que era certo, mesmo quando ninguém estava olhando."
    },
    {
        reference: "Romanos 12:21 / Vencendo o Mal",
        text: "Não se deixem vencer pelo mal, mas vençam o mal com o bem.",
        reflection: "Teologicamente, o mal é uma força ativa que busca nos corromper. Racionalmente, se um policial responde à violência com brutalidade desnecessária ou ao desrespeito com arrogância, ele foi 'vencido pelo mal' da rua. Vencer o mal com o bem significa manter o profissionalismo e a justiça mesmo diante do pior cenário. É usar a força legal para cessar a agressão, mas sem permitir que o ódio tome conta do seu coração. Sua missão é ser o freio da maldade, não o combustível dela. Que a luz da sua conduta hoje seja tão forte que as trevas da criminalidade não consigam te tocar."
    },
    {
        reference: "Mateus 10:28 / A Prioridade do Medo",
        text: "Não tenham medo dos que matam o corpo, mas não podem matar a alma.",
        reflection: "Este é um dos versículos mais fortes para quem lida com o risco de vida. Racionalmente, o treinamento serve para preservar o corpo. Mas espiritualmente, existe algo muito mais valioso em jogo: a sua paz e sua eternidade. Quando você entende que sua alma está segura nas mãos de Deus, o medo do perigo físico perde o poder de te paralisar. Você passa a operar por dever e convicção, e não por puro instinto de sobrevivência. Vá para o serviço com a confiança de que o pior que pode acontecer a um filho de Deus é o Céu. Isso te dará a clareza necessária para decidir com coragem."
    },
    {
        reference: "Isaías 6:8 / A Resposta ao Chamado",
        text: "Ouvi a voz do Senhor, que dizia: 'A quem enviarei?'. E eu respondi: 'Eis-me aqui. Envia-me!'",
        reflection: "Teologicamente, a segurança pública é uma forma de sacerdócio social. Enquanto muitos fogem do perigo, você se voluntariou para ir em direção a ele. Racionalmente, essa disposição é o que mantém a civilização de pé. Quando o rádio modula uma ocorrência difícil, lembre-se desse 'Eis-me aqui'. Você foi enviado por Deus para ser a barreira entre o inocente e o culpado. Que esse propósito renove suas forças quando o cansaço bater. Você não está apenas cumprindo uma escala; você está respondendo a um chamado de proteção que foi feito lá no alto."
    },
    // PEGADA ESPIRITUAL
    {
        reference: "Salmos 18:32 / O Revestimento de Força",
        text: "Ele é o Deus que me reveste de força e torna perfeito o meu caminho.",
        reflection: "Espiritualmente, o seu vigor não vem apenas da saúde física, mas do revestimento que Deus coloca sobre você. Racionalmente, 'tornar o caminho perfeito' significa que, mesmo em meio a erros e imprevistos, o resultado final será guiado pela vontade de Deus. Antes de sair para a rua, peça esse revestimento. Que Deus prepare os seus encontros, as suas palavras nas abordagens e as suas decisões táticas. Quando você caminha sob a orientação divina, até os momentos de tensão servem para o seu aprendizado e para o livramento de todos. Vá revestido da força que não se esgota."
    },
    {
        reference: "Filipenses 4:7 / A Sentinela do Coração",
        text: "E a paz de Deus, que excede todo o entendimento, guardará os seus corações e as suas mentes.",
        reflection: "A palavra 'guardar' aqui, no original, refere-se a uma sentinela militar protegendo um acampamento. Espiritualmente, Deus se oferece para ser a segurança da sua mente contra o estresse e o trauma. Racionalmente, se você perde a paz interior, sua capacidade de processar informações na rua cai. Peça hoje essa paz que 'não faz sentido' diante do caos. É a calma de Jesus dormindo no meio da tempestade. Deixe que Ele faça a segurança da sua saúde mental, para que você possa focar na segurança da cidade com total clareza."
    },
    {
        reference: "Salmos 139:12 / A Visão na Escuridão",
        text: "Mesmo as trevas não são escuras para ti; a noite brilha como o dia...",
        reflection: "Espiritualmente, nada acontece fora do olhar de Deus. Racionalmente, a noite é o cenário preferido do crime, onde a visibilidade é reduzida e o perigo se esconde. Peça hoje ao Senhor que te dê 'visão noturna' espiritual. Que Ele te mostre o que está oculto: a intenção real atrás de um olhar, o objeto escondido sob o banco do carro, a emboscada planejada na esquina. Patrulhar com a consciência de que Deus enxerga tudo traz uma confiança operacional inigualável. Você tem o melhor sistema de observação do universo operando ao seu favor."
    },
    // PEGADA RACIONAL
    {
        reference: "Provérbios 14:15 / O Valor da Evidência",
        text: "O ingênuo acredita em qualquer coisa, mas o prudente olha bem por onde pisa.",
        reflection: "Racionalmente, a base do bom policiamento é o ceticismo saudável. Acreditar na primeira versão de um fato sem checar as evidências é o caminho para o erro judiciário ou tático. Espiritualmente, Deus valoriza a prudência. 'Olhar bem por onde pisa' é verificar os riscos, conferir as informações e não agir por impulso. No seu turno, seja criterioso. Não se deixe levar por aparências ou por palavras rápidas. Que o seu discernimento seja aguçado para separar a mentira da verdade. Ser prudente é a forma mais inteligente de proteger sua carreira e sua vida."
    },
    {
        reference: "Lucas 14:31 / O Planejamento do Combate",
        text: "Qual é o rei que, indo para a guerra, não se assenta primeiro para considerar se pode resistir?",
        reflection: "Jesus aqui valida a importância do planejamento e da avaliação de riscos. Racionalmente, entrar em uma situação sem analisar a força do oponente e as suas próprias condições é imprudência, não coragem. Antes de qualquer desembarque ou incursão, 'assente-se' mentalmente por um segundo e avalie. Peça apoio se necessário, use a técnica correta, gerencie seus recursos. A coragem cristã é estratégica e busca a preservação da vida. Que o seu dia seja marcado por decisões inteligentes, baseadas em uma avaliação realista do cenário."
    },
    {
        reference: "Provérbios 25:28 / A Muralha da Disciplina",
        text: "Como a cidade com os muros derrubados, assim é quem não sabe dominar-se.",
        reflection: "Na antiguidade, uma cidade sem muros era uma cidade morta, à mercê de qualquer invasor. Racionalmente, o seu autocontrole é o seu muro. Se um criminoso ou um cidadão mal-educado consegue te tirar do sério, ele derrubou seu muro e agora controla as suas reações. Espiritualmente, o domínio próprio é um sinal de força real. Não permita que provocações externas destruam a sua autoridade. Mantenha seus muros erguidos através da disciplina e da calma. Quem domina a si mesmo tem o poder de dominar qualquer situação de crise."
    },
    {
        reference: "Salmos 34:7 / O Apoio Tático Invisível",
        text: "O anjo do Senhor acampa-se ao redor dos que o temem, e os livra.",
        reflection: "A palavra 'acampar' sugere uma presença contínua e vigilante, como uma tropa em prontidão. Racionalmente, saber que você tem um suporte espiritual te permite operar com menos ansiedade e mais foco. Espiritualmente, essa promessa é um escudo para o policial que honra a Deus no serviço. Que hoje você sinta essa presença ao redor da sua viatura. Que nos momentos de perigo real, você se lembre que existe um apoio tático que não depende de rádio ou de reforços humanos. Opere com coragem, sabendo que o acampamento de Deus está montado ao seu redor."
    }
];

export default function DailyDevotional() {
    const [devotional, setDevotional] = useState(devotionals[0]);

    useEffect(() => {
        const now = new Date();
        const randomIndex = Math.floor(Math.random() * devotionals.length);
        const randomDevotional = devotionals[randomIndex];
        setDevotional(randomDevotional);

        const requestNotification = async () => {
            if (!("Notification" in window)) return;

            if (Notification.permission === "default") {
                await Notification.requestPermission();
            }

            if (Notification.permission === "granted") {
                const todayStr = now.toDateString();
                const lastNotified = localStorage.getItem('lastDevotionalNotified');

                if (lastNotified !== todayStr) {
                    new Notification("Blindagem Diária - QAP HUB", {
                        body: randomDevotional.text,
                        icon: "/vite.svg"
                    });
                    localStorage.setItem('lastDevotionalNotified', todayStr);
                }
            }
        };

        requestNotification();
    }, []);

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg mb-6 w-full">
            <div className="flex items-center gap-2 mb-3 border-b border-slate-700 pb-2">
                <BookOpen className="w-5 h-5 text-blue-400" />
                <h2 className="text-sm font-bold text-slate-200 tracking-wider">BLINDAGEM DIÁRIA</h2>
            </div>
            <div className="mt-4">
                <h3 className="text-blue-300 font-semibold mb-2">{devotional.reference}</h3>
                <p className="text-slate-100 italic mb-4 leading-relaxed">"{devotional.text}"</p>
                <div className="bg-slate-800/50 p-4 rounded-lg border-l-2 border-blue-500">
                    <p className="text-slate-300 text-sm leading-relaxed">{devotional.reflection}</p>
                </div>
            </div>
        </div>
    );
}
