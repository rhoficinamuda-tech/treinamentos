/* ===== CURSOS EM JOGO. F = fases (t título, m medalha, c cartas, a desafios, f fontes). P = prova [pergunta, opções, certa, fase] ===== */
const CURSOS={};
CURSOS.assedio={ft:'palma',n:'Prevenção ao assédio e respeito',p:'todos',ic:'FaHandHoldingHeart',cor:'#cb4f36',d:'O que é assédio moral e sexual, como agir e onde buscar ajuda.',F:[
{t:'Reconhecer o assédio',m:'Olhar de respeito',c:[
['Respeito é regra, não favor','Todas as pessoas têm direito a um trabalho sem humilhação, ameaça ou violência. Isso vale para quem lidera, para colegas, clientes e fornecedores.','Uma brincadeira só é brincadeira quando é boa para todos.'],
['Assédio moral','São condutas abusivas que humilham, isolam, ameaçam ou constrangem a pessoa no trabalho, em geral de forma repetida. Pode vir da chefia, de colegas ou até da equipe contra o líder.','Apelidos ofensivos, gritos, deixar alguém sem tarefa de propósito, espalhar boatos.'],
['Assédio sexual','É conduta de natureza sexual <b>não desejada</b>, que constrange. O Código Penal (art. 216-A) trata como crime constranger alguém para obter vantagem sexual usando a posição de chefia. Toque sem permissão também pode ser crime, mesmo entre colegas ou por clientes.','Convite insistente depois do “não”, comentário sobre o corpo, mensagem íntima.']],
a:[{k:'c',q:'O que é cada situação?',g:['Conduta abusiva','Relação de trabalho com respeito'],i:[['Apelido sobre o corpo de um colega, repetido todo dia',0],['Feedback em particular, com exemplo e prazo',1],['Convite insistente depois de um “não”',0],['Pedir que uma tarefa seja refeita, explicando o motivo',1],['Ameaçar de demissão quem recusou um convite',0]],e:'O que separa os dois é o respeito e o consentimento.'},
{k:'q',q:'Quem pode sofrer assédio no trabalho?',o:['Só quem é novo na empresa','Só mulheres','Qualquer pessoa, em qualquer cargo','Só quem não reclama'],r:2,e:'Qualquer pessoa pode sofrer. Alguns grupos são mais atingidos, e isso pede atenção maior.'}],f:'Código Penal, arts. 215-A e 216-A; NR-1, item 1.4.1.1'},
{t:'Agir com segurança',m:'Rede de apoio',c:[
['Se aconteceu com você','A culpa não é sua. Se puder, anote data, horário, local, o que foi dito e quem viu. Guarde mensagens. Converse com alguém de confiança e procure o canal que for mais seguro para você.','Anotar logo depois ajuda a lembrar dos detalhes.'],
['Se alguém te contar','Ouça sem julgar e sem duvidar. Não confronte a pessoa acusada e não espalhe. Explique os canais e respeite a decisão de quem sofreu.','“Obrigado por confiar em mim. Você não está sozinho. Quer ajuda para procurar o canal?”'],
['Se você presenciou','Você pode ajudar sem se colocar em risco: interrompa a situação com uma desculpa, fique ao lado da pessoa, pergunte depois se ela está bem e informe o canal.','“Ana, me ajuda aqui um minuto?” já tira a pessoa da situação.']],
a:[{k:'d',q:'<b>Caso fictício.</b> Um cliente faz comentários sobre o corpo de uma vendedora e ela fica sem reação. Você está por perto.',o:[['Finjo que não vi. É cliente.',0,'Ela se sentiu sozinha. Ser cliente não dá direito a desrespeitar ninguém.'],['Me aproximo, chamo a colega para outra tarefa, aviso a liderança e depois pergunto como ela está.',1,'A situação foi interrompida e ela recebeu apoio. A liderança assumiu o atendimento.'],['Digo a ela que leve na esportiva.',0,'Isso diminui o que ela sentiu e faz a violência parecer normal.']]},
{k:'o',q:'Um colega conta que está sofrendo assédio. Coloque em ordem.',i:['Ouvir em lugar reservado','Acolher sem julgar','Explicar os canais disponíveis','Respeitar a decisão dele e guardar sigilo'],e:'Primeiro a pessoa, depois o procedimento.'}],f:'Lei 14.457/2022, art. 23; NR-1, item 1.4.1.1'},
{t:'Canais e responsabilidade de cada um',m:'Guardião do respeito',c:[
['O que a lei pede','A Lei 14.457/2022 determina que empresas com CIPA tenham regras de conduta, procedimento para receber e apurar denúncias, com <b>anonimato de quem denuncia</b>, e capacitação pelo menos a cada 12 meses.','Este treinamento faz parte dessa prevenção.'],
['Onde buscar ajuda','Na Muda: Ouvidoria e RH. Fora da empresa: <b>190</b> em perigo imediato, <b>180</b> Central de Atendimento à Mulher, <b>Disque 100</b> para violação de direitos, e o Ministério Público do Trabalho.','Se não souber por onde começar, pergunte ao RH qual é o canal da sua unidade.'],
['O papel de cada um','<b>Todos:</b> respeitar e não se calar. <b>Líder:</b> dar exemplo, agir rápido, acolher e encaminhar. <b>Empresa:</b> apurar com sigilo e proteger quem denuncia.','Líder que ri da piada ofensiva autoriza a próxima.']],
a:[{k:'p',q:'Ligue cada canal à situação.',i:[['190','Perigo imediato'],['180','Atendimento à mulher'],['Disque 100','Violação de direitos humanos'],['Ouvidoria e RH','Apuração dentro da empresa']],e:'Salve esses números. Eles podem ajudar alguém perto de você.'},
{k:'q',q:'Uma denúncia foi feita. O que o líder deve fazer?',o:['Descobrir quem denunciou','Investigar por conta própria','Guardar sigilo, encaminhar ao canal e cuidar para que ninguém sofra retaliação','Reunir a equipe para falar do caso'],r:2,e:'Retaliação é um castigo a quem denuncia, e não pode acontecer.'}],f:'Lei 14.457/2022, art. 23; NR-1, item 1.4.1.1'}],
P:[['O que define o assédio sexual?',['Qualquer elogio','Conduta de natureza sexual não desejada, que constrange','Só o contato físico','Só o que vem do chefe'],1,0],['Cobrar resultado com respeito é:',['Assédio moral','Parte da gestão','Proibido por lei','Uma ofensa'],1,0],['Ao ouvir um relato, a primeira atitude é:',['Pedir provas','Confrontar o acusado','Acolher sem julgar','Contar ao grupo'],2,1],['Quem presencia um assédio pode:',['Fingir que não viu','Interromper a situação com segurança e avisar o canal','Filmar e publicar','Rir para não criar clima'],1,1],['Em perigo imediato, ligue:',['190','100','188','156'],0,2],['Quem denuncia tem direito a:',['Ser transferido à força','Anonimato e proteção contra retaliação','Uma advertência','Nada'],1,2]]};

CURSOS.psico={ft:'preto',n:'Riscos psicossociais para líderes (NR-01)',p:'lider',ic:'FaBrain',cor:'#5f7254',d:'Como a organização do trabalho afeta a saúde e o que o líder pode mudar.',F:[
{t:'Entender o risco psicossocial',m:'Líder atento',c:[
['O que são','<b>Fatores de risco psicossociais</b> são características da organização do trabalho que podem adoecer: excesso de tarefas, metas impossíveis, falta de apoio, falta de clareza, conflitos e assédio. O foco é o trabalho, e não a vida pessoal de ninguém.','Prazo mudando toda hora, sem aviso, é um fator de risco.'],
['Por que está na NR-1','Desde 26 de maio de 2026, a NR-1 inclui de forma expressa esses fatores no gerenciamento de riscos. A empresa precisa identificar, avaliar, agir e acompanhar, como faz com ruído ou máquina.','O cuidado com a mente entra no mesmo plano que o cuidado com o corpo.'],
['O que não é papel do líder','O líder não dá diagnóstico, não pergunta sobre remédios e não vira terapeuta. Ele observa o trabalho, conversa com respeito, ajusta o que está ao seu alcance e encaminha.','Em vez de “você está com depressão?”, prefira “como está sua carga de trabalho?”.']],
a:[{k:'c',q:'É fator de risco do trabalho?',g:['Sim, está no trabalho','Não, é da vida pessoal'],i:[['Meta que ninguém consegue alcançar',0],['Falta de pausa durante o turno',0],['Término de um namoro',1],['Ordens diferentes de dois chefes',0],['Gritos frequentes no setor',0]],e:'O líder age sobre o trabalho. Diante de questões pessoais, acolhe e indica apoio.'},
{k:'q',q:'Qual pergunta é mais adequada?',o:['“Você toma remédio?”','“Qual é o seu diagnóstico?”','“O que no trabalho está pesando mais para você hoje?”','“Isso é frescura?”'],r:2,e:'Ela fala do trabalho, abre a conversa e respeita a privacidade.'}],f:'NR-1, itens 1.5.3.1.4 e 1.5.3.2.1; MTE, perguntas e respostas sobre GRO e PGR (maio de 2026)'},
{t:'Perceber os sinais',m:'Radar ligado',c:[
['Sinais na equipe','Mais faltas, atrasos, erros, conflitos, pedidos de desligamento e silêncio nas reuniões. Um sinal sozinho não prova nada. Vários juntos pedem conversa.','Um setor com três pedidos de saída em um mês está dizendo algo.'],
['Sinais em uma pessoa','Mudança de comportamento: isolamento, irritação, cansaço constante, queda de rendimento. Não rotule. Pergunte e escute.','“Notei você mais quieto nas últimas semanas. Como posso ajudar?”'],
['Olhe para a causa no trabalho','Pergunte-se: a demanda cabe na jornada? As pessoas sabem o que se espera? Têm apoio? Podem opinar? São reconhecidas? O clima é de respeito?','Essas seis perguntas valem uma boa reunião com o time.']],
a:[{k:'d',q:'<b>Caso fictício.</b> Bruno, sempre pontual, começou a se atrasar e a errar. O que você faz?',o:[['Dou uma advertência na frente do time.',0,'Bruno se fechou e a equipe ficou com medo de falar.'],['Chamo em particular, digo o que observei, pergunto o que está acontecendo no trabalho e combinamos ajustes.',1,'Ele contou que acumulava duas funções havia um mês. A carga foi redistribuída.'],['Espero passar.',0,'O problema cresceu e Bruno pediu desligamento.']]},
{k:'p',q:'Ligue o fator de risco à ação do líder.',i:[['Sobrecarga','Redistribuir tarefas e rever prazos'],['Falta de clareza','Explicar papéis e prioridades'],['Falta de reconhecimento','Reconhecer entregas de forma específica'],['Conflito constante','Mediar a conversa cedo']],e:'A maioria das ações custa pouco e depende da gestão do dia a dia.'}],f:'NR-1, itens 1.5.3.1.4 e 1.5.4'},
{t:'Agir e acompanhar',m:'Cuidado em ação',c:[
['Primeiro mude o trabalho','Palestra e ginástica ajudam, mas não resolvem sobrecarga. A prevenção começa pela causa: carga, ritmo, clareza, apoio e respeito.','Antes de propor uma palestra sobre estresse, reveja a escala.'],
['Combine e registre','Defina uma ação, um responsável e um prazo. Leve ao RH o que foge da sua alçada, para entrar no plano de ação do PGR.','Ação: revisar metas do setor. Quem: gerente e RH. Quando: até o dia 15.'],
['Quando buscar ajuda','Se alguém falar em desistir da vida ou parecer em perigo, não deixe a pessoa sozinha, leve a sério e acione apoio: RH, serviço de saúde, <b>SAMU 192</b> ou <b>CVV 188</b>, gratuito, 24 horas.','Você não precisa ter todas as respostas. Precisa ficar por perto e chamar ajuda.']],
a:[{k:'o',q:'Ordene o ciclo do cuidado.',i:['Identificar o que no trabalho está pesando','Ouvir a equipe','Definir a ação com responsável e prazo','Acompanhar e ajustar'],e:'Sem acompanhamento, a ação vira promessa.'},
{k:'q',q:'A equipe está sobrecarregada. Qual ação ataca a causa?',o:['Distribuir frutas','Rever a carga, as prioridades e a escala','Fazer um mural motivacional','Pedir mais dedicação'],r:1,e:'As outras podem até agradar, mas a sobrecarga continua.'}],f:'NR-1, itens 1.4.1 g e 1.5.5.2; canais de apoio SAMU 192 e CVV 188'}],
P:[['Fator de risco psicossocial é:',['Um problema da personalidade','Uma característica da organização do trabalho que pode adoecer','Uma doença','Um tipo de EPI'],1,0],['O líder deve:',['Dar diagnóstico','Observar o trabalho, conversar e encaminhar','Perguntar sobre remédios','Ignorar'],1,0],['Vários pedidos de saída e faltas em um setor indicam:',['Azar','Necessidade de investigar as condições de trabalho','Falta de punição','Nada'],1,1],['Ao notar mudança em alguém, comece por:',['Uma conversa particular e respeitosa','Uma advertência','Um comentário no grupo','Uma piada'],0,1],['Qual medida atua na causa da sobrecarga?',['Rever a carga e as prioridades','Uma palestra','Um brinde','Um cartaz'],0,2],['Se alguém falar em desistir da vida:',['Deixar sozinho para pensar','Mudar de assunto','Ficar por perto, levar a sério e acionar apoio, como SAMU 192 ou CVV 188','Esperar a próxima reunião'],2,2]]};

CURSOS.coleta={ft:'flor',n:'Coleta seletiva',p:'todos',ic:'FaRecycle',cor:'#5f7254',d:'Separar recicláveis, orgânicos e rejeitos do jeito certo.',F:[
{t:'Por que separar',m:'Amigo do planeta',c:[
['Lixo não é tudo igual','<b>Resíduo</b> é o que ainda pode ser aproveitado. <b>Rejeito</b> é o que sobra quando não há mais como reaproveitar ou reciclar. Quando misturamos tudo, resíduo bom vira rejeito.','Papelão limpo é resíduo. Papelão encharcado de comida costuma virar rejeito.'],
['A ordem que a lei indica','A Política Nacional de Resíduos Sólidos (Lei 12.305/2010) dá esta prioridade: não gerar, reduzir, reutilizar, reciclar, tratar e, por último, descartar de forma adequada.','Na moda circular, reutilizar o tecido vem antes de reciclar.'],
['Três grupos para o dia a dia','<b>Recicláveis:</b> papel, plástico, metal e vidro, limpos e secos. <b>Orgânicos:</b> restos de comida, cascas, borra de café. <b>Rejeitos:</b> papel higiênico, guardanapo sujo, fita adesiva, etiqueta colada.','Na dúvida, veja a identificação da lixeira da sua unidade.']],
a:[{k:'o',q:'Ordene, da melhor atitude para a última opção.',i:['Não gerar','Reduzir','Reutilizar','Reciclar','Tratar','Descartar de forma adequada'],e:'Reciclar é importante, mas não é a primeira opção.'},
{k:'c',q:'Para onde vai?',g:['Reciclável','Orgânico','Rejeito'],i:[['Caixa de papelão limpa e seca',0],['Casca de banana',1],['Guardanapo engordurado',2],['Garrafa plástica vazia e enxaguada',0],['Borra de café',1],['Fita adesiva usada',2]],e:'Limpo e seco é a senha da reciclagem.'}],f:'Lei 12.305/2010, art. 9º'},
{t:'Separar do jeito certo',m:'Separador expert',c:[
['As cores da coleta','A Resolução CONAMA 275/2001 define: <b>azul</b> papel, <b>vermelho</b> plástico, <b>verde</b> vidro, <b>amarelo</b> metal, <b>marrom</b> orgânico e <b>cinza</b> não reciclável.','Algumas unidades usam só três lixeiras: recicláveis, orgânicos e rejeitos. Siga a placa.'],
['Prepare antes de jogar','Esvazie, passe uma água rápida se tiver resto de alimento, deixe secar e amasse para ocupar menos espaço. Vidro quebrado deve ser embrulhado e identificado.','Quem recolhe pode se cortar. Embrulhar o vidro é cuidar de alguém.'],
['Descarte especial','Pilhas, baterias, lâmpadas, eletrônicos e restos de tinta <b>não vão</b> em nenhuma lixeira comum. Precisam de ponto próprio de coleta.','Junte as pilhas em um pote e entregue no ponto indicado pela sua unidade.']],
a:[{k:'p',q:'Ligue a cor ao material.',i:[['Azul','Papel'],['Vermelho','Plástico'],['Verde','Vidro'],['Amarelo','Metal'],['Marrom','Orgânico']],e:'As cores são um padrão nacional.'},
{k:'d',q:'<b>Situação.</b> Quebrou um espelho no provador. O que fazer?',o:[['Jogar os cacos direto no saco.',0,'A pessoa que recolheu o saco se cortou.'],['Isolar a área, recolher com pá, embrulhar bem, identificar e seguir a orientação da unidade.',1,'Ninguém se feriu. E espelho não vai com o vidro comum, porque tem outra composição.'],['Colocar na lixeira de vidro.',0,'Espelho não é reciclado com vidro comum e ainda contamina o lote.']]}],f:'Resolução CONAMA 275/2001; Lei 12.305/2010, art. 33'},
{t:'Coleta seletiva na Muda',m:'Agente circular',c:[
['Retalho tem valor','Antes de descartar tecido, aviamento ou embalagem, pergunte: dá para usar de novo aqui? Na economia circular, o material fica em uso pelo maior tempo possível.','Retalho pode virar forro, detalhe, amostra ou embalagem.'],
['Na loja e no galpão','Desmonte as caixas, separe plástico de embalagem, mantenha o corredor livre e não deixe acumular. Material espalhado também é risco de tropeço e de incêndio.','Fim do turno: cinco minutos para deixar tudo separado.'],
['Dê o exemplo','Se vir algo na lixeira errada, explique com gentileza. Proponha melhorias: uma placa mais clara já ajuda muito.','“Esse copo vai aqui, porque está sujo. Posso te mostrar a regra?”']],
a:[{k:'q',q:'Sobrou um pedaço grande de tecido em bom estado. Primeira pergunta:',o:['Em qual lixeira jogo?','Dá para usar de novo?','Quem deixou aqui?','Posso levar para casa?'],r:1,e:'Reutilizar vem antes de reciclar.'},
{k:'c',q:'Ajuda ou atrapalha a coleta?',g:['Ajuda','Atrapalha'],i:[['Amassar a garrafa vazia',0],['Misturar comida com papelão',1],['Identificar as lixeiras com exemplos',0],['Jogar pilha no lixo comum',1]],e:'Uma lixeira bem identificada evita muita dúvida.'}],f:'Lei 12.305/2010; princípios da economia circular (Fundação Ellen MacArthur)'}],
P:[['Qual é a primeira opção na ordem da lei?',['Reciclar','Não gerar','Tratar','Descartar'],1,0],['Rejeito é:',['O que não tem mais como reaproveitar ou reciclar','Todo papel','Resto de comida','Vidro limpo'],0,0],['A cor azul indica:',['Vidro','Metal','Papel','Orgânico'],2,1],['Pilhas usadas vão:',['Na lixeira vermelha','No lixo comum','Em ponto próprio de coleta','No orgânico'],2,1],['Papelão reciclável precisa estar:',['Molhado','Limpo e seco','Com fita','Picado'],1,0],['Tecido em bom estado deve primeiro:',['Ser reutilizado','Ir para o rejeito','Ser queimado','Ficar no corredor'],0,2]]};

CURSOS.circular={ft:'tecidos',n:'Moda circular e upcycling',p:'todos',ic:'FaTshirt',cor:'#713127',d:'O que é moda circular e como cada área faz parte dela.',F:[
{t:'Do linear ao circular',m:'Mente circular',c:[
['O jeito antigo: linear','Extrair, produzir, usar e jogar fora. Esse caminho gasta muita água, energia e matéria-prima, e termina em lixo.','Uma peça usada poucas vezes e descartada desperdiça tudo o que foi gasto para fazê-la.'],
['O jeito circular','A economia circular tem três ideias: <b>evitar resíduos e poluição</b> desde o projeto, <b>manter produtos e materiais em uso</b> e <b>regenerar a natureza</b>.','Consertar, revender, transformar e reaproveitar mantêm a peça viva.'],
['Palavras do dia a dia','<b>Reúso:</b> usar de novo, como está. <b>Conserto:</b> reparar. <b>Upcycling:</b> transformar em algo de maior valor. <b>Reciclagem:</b> desfazer o material para virar matéria-prima.','Uma cortina vira jaqueta: upcycling. Garrafa vira fio: reciclagem.']],
a:[{k:'c',q:'Que prática é esta?',g:['Reúso','Conserto','Upcycling','Reciclagem'],i:[['Revender uma camisa em bom estado',0],['Trocar o zíper de uma calça',1],['Transformar retalhos em uma jaqueta',2],['Desfibrar tecido para fazer novo fio',3],['Criar uma bolsa com lona de banner',2]],e:'Quanto menos o material precisa ser desfeito, mais do seu valor é preservado.'},
{k:'q',q:'Qual é a melhor definição de upcycling?',o:['Lavar e guardar','Transformar algo em um produto de maior valor','Jogar no reciclável','Comprar tecido novo'],r:1,e:'O material ganha nova função, novo design e nova história.'}],f:'Fundação Ellen MacArthur, princípios da economia circular'},
{t:'O caminho da peça',m:'Conhecedor do processo',c:[
['Cada área conta','Quem recebe e faz a triagem decide o que pode ser aproveitado. Quem cria enxerga possibilidade. Quem costura dá qualidade. Quem vende conta a história.','Uma triagem cuidadosa evita que um bom tecido se perca.'],
['Qualidade faz durar','Peça circular precisa durar. Costura firme, acabamento e revisão fazem parte da sustentabilidade.','Peça que volta com defeito gasta material e tempo duas vezes.'],
['Peça única pede cuidado','No upcycling, pode haver pequenas diferenças entre peças. Diferença faz parte do valor. Defeito, não. É preciso saber distinguir.','Variação de estampa: característica. Costura aberta: defeito.']],
a:[{k:'o',q:'Ordene um caminho possível da peça.',i:['Recebimento do material','Triagem','Criação e corte','Costura e acabamento','Venda e história da peça'],e:'Cada etapa depende do cuidado da anterior.'},
{k:'c',q:'Característica ou defeito?',g:['Característica','Defeito'],i:[['Estampa diferente entre duas bolsas',0],['Costura aberta na lateral',1],['Tom levemente variado por usar retalhos',0],['Botão solto',1]],e:'Explique a característica e corrija o defeito.'}],f:'Conceitos gerais de moda circular e controle de qualidade'},
{t:'Comunicar sem exagero',m:'Voz da moda circular',c:[
['Conte com verdade','O cliente valoriza saber de onde vem o material e como foi transformado. Fale só do que você sabe. Se não souber, diga que vai verificar.','“Esta peça foi feita com reaproveitamento de tecido. Vou confirmar a origem para você.”'],
['Cuidado com o greenwashing','<b>Greenwashing</b> é parecer mais sustentável do que se é, com frases vagas ou sem prova. O Código de Defesa do Consumidor proíbe propaganda enganosa (art. 37).','Evite “100% ecológico” e “zero impacto” sem comprovação.'],
['Seu gesto conta','Orientar o cliente a lavar menos, consertar e passar adiante também é moda circular.','“Se um dia não usar mais, dá para consertar ou passar para alguém.”']],
a:[{k:'c',q:'Frase clara ou exagerada?',g:['Clara','Exagerada'],i:[['“Feita com reaproveitamento de tecidos”',0],['“Não causa nenhum impacto no planeta”',1],['“Vou confirmar a composição para você”',0],['“A marca mais sustentável do mundo”',1]],e:'Confiança vem de informação verdadeira.'},
{k:'d',q:'Um cliente pergunta: “Quanto de água esta peça economizou?”. Você não sabe.',o:[['Invento um número alto.',0,'O cliente pesquisou, viu que era falso e perdeu a confiança.'],['Digo que não tenho esse dado, explico o que sei sobre o reaproveitamento e me ofereço para verificar.',1,'O cliente gostou da sinceridade e quis conhecer mais.'],['Mudo de assunto.',0,'Ele percebeu e ficou desconfiado.']]}],f:'Código de Defesa do Consumidor, art. 37'}],
P:[['A economia linear termina em:',['Reúso','Lixo','Conserto','Regeneração'],1,0],['Transformar retalhos em jaqueta é:',['Reciclagem','Upcycling','Reúso','Descarte'],1,0],['Na triagem, o cuidado principal é:',['Ir rápido e descartar tudo','Identificar o que pode ser aproveitado','Vender','Passar a peça'],1,1],['Costura aberta é:',['Charme','Característica','Defeito','Upcycling'],2,1],['Greenwashing é:',['Lavar com água fria','Parecer mais sustentável do que é, sem prova','Usar tecido verde','Reciclar'],1,2],['Se não sabe a resposta ao cliente:',['Invente','Mude de assunto','Diga que vai verificar','Culpe o fornecedor'],2,2]]};

CURSOS.cnv={prog:'Gerentes de Loja',ft:'preto',n:'Comunicação não violenta',p:'lider',ic:'FaComments',cor:'#cb4f36',d:'Transformar conversas difíceis em diálogo e confiança.',F:[
{t:'Os quatro passos',m:'Escuta aberta',c:[
['O que é CNV','A <b>Comunicação Não Violenta</b> foi criada pelo psicólogo Marshall Rosenberg. Ela ajuda a falar com honestidade e a ouvir com empatia, sem culpa e sem ataque. Não é falar baixinho nem concordar com tudo.','Dá para ser firme e respeitoso na mesma frase.'],
['Quatro componentes','<ol><li><b>Observação:</b> o que aconteceu, sem julgar.</li><li><b>Sentimento:</b> como me sinto.</li><li><b>Necessidade:</b> o que é importante para mim.</li><li><b>Pedido:</b> o que peço, de forma clara.</li></ol>','“O relatório chegou depois do prazo nas últimas duas semanas. Fico preocupado, porque preciso de previsão. Você pode me avisar um dia antes se atrasar?”'],
['Observar não é julgar','Observação é o que uma câmera filmaria. Julgamento é a nossa opinião sobre isso.','Observação: “chegou às 9h20”. Julgamento: “é irresponsável”.']],
a:[{k:'c',q:'Observação ou julgamento?',g:['Observação','Julgamento'],i:[['“Você chegou às 9h20 três vezes nesta semana”',0],['“Você não quer nada com o trabalho”',1],['“O pedido saiu com duas peças trocadas”',0],['“Você é desorganizado”',1]],e:'Com julgamento, a pessoa se defende. Com observação, ela escuta.'},
{k:'o',q:'Monte a frase na ordem da CNV.',i:['“O estoque ficou aberto ontem à noite.”','“Fiquei preocupado,”','“porque a segurança de todos é importante para mim.”','“Você pode conferir a porta antes de sair?”'],e:'Observação, sentimento, necessidade e pedido.'}],f:'Marshall Rosenberg, Comunicação Não Violenta'},
{t:'Pedir e ouvir',m:'Ponte de diálogo',c:[
['Pedido não é exigência','No pedido, a outra pessoa pode dizer não e propor outro caminho. Se o “não” gera castigo, era exigência. No trabalho há ordens necessárias: seja claro sobre o que é combinável e o que não é.','“Usar o protetor é obrigatório. O modelo, podemos escolher juntos.”'],
['Peça de forma concreta','Diga o que você quer, e não só o que não quer. Com ação, prazo e possibilidade real.','Vago: “seja mais proativo”. Concreto: “me avise quando o estoque chegar a 10 unidades”.'],
['Ouvir com empatia','Antes de responder, tente entender o sentimento e a necessidade do outro. Confirme se entendeu.','“Você está chateado porque queria ter sido consultado. É isso?”']],
a:[{k:'c',q:'Pedido claro ou vago?',g:['Claro','Vago'],i:[['“Me envie a escala até sexta, às 12h”',0],['“Quero mais comprometimento”',1],['“Fale comigo antes de trocar o turno”',0],['“Melhore sua postura”',1]],e:'Se a pessoa não sabe o que fazer amanhã, o pedido ainda está vago.'},
{k:'d',q:'Um colaborador diz, irritado: “Aqui ninguém me escuta!”',o:[['“Isso não é verdade.”',0,'Ele se irritou mais. Negar o sentimento fecha a conversa.'],['“Você está frustrado porque trouxe ideias e não teve retorno. É isso?”',1,'Ele respirou, explicou o caso e vocês combinaram uma resposta até sexta.'],['“Se está ruim, procure outro lugar.”',0,'A confiança acabou ali, e o time inteiro percebeu.']]}],f:'Marshall Rosenberg, Comunicação Não Violenta'},
{t:'CNV em conversas difíceis',m:'Mediador de confiança',c:[
['Prepare a conversa','Pense antes: qual é o fato? O que sinto? O que é importante? O que vou pedir? Escolha um lugar reservado e um horário sem pressa.','Dois minutos de preparo evitam dias de clima ruim.'],
['Quando você está com raiva','A raiva avisa que algo importante não foi atendido. Pare, respire, descubra a necessidade e só depois fale.','“Quero falar disso com calma. Podemos conversar às 15h?”'],
['Dizer não com respeito','Explique o motivo, reconheça o pedido e, se possível, ofereça uma alternativa.','“Entendo que você precisa da folga. Na sexta faltam duas pessoas. Consegue na segunda?”']],
a:[{k:'q',q:'Você vai falar com raiva. O melhor é:',o:['Falar logo, para aliviar','Mandar uma mensagem longa','Fazer uma pausa e marcar a conversa','Reclamar com outro colega'],r:2,e:'A pausa protege a relação e melhora a conversa.'},
{k:'p',q:'Ligue a frase ao componente.',i:[['“A peça voltou duas vezes”','Observação'],['“Estou preocupado”','Sentimento'],['“Qualidade é importante para nós”','Necessidade'],['“Pode revisar antes de enviar?”','Pedido']],e:'Com prática, os quatro passos ficam naturais.'}],f:'Marshall Rosenberg, Comunicação Não Violenta'}],
P:[['Qual é a ordem dos componentes?',['Pedido, raiva, silêncio, desculpa','Observação, sentimento, necessidade e pedido','Crítica, elogio, crítica, pedido','Fato, culpa, castigo e pedido'],1,0],['Qual é uma observação?',['“Você é lento”','“O pedido atrasou dois dias”','“Você não liga”','“Sempre igual”'],1,0],['Um pedido claro tem:',['Ironia','Ação concreta e prazo','Ameaça','Indireta'],1,1],['Empatia é:',['Concordar com tudo','Tentar entender o que o outro sente e precisa','Dar conselho rápido','Ter pena'],1,1],['Com raiva, o primeiro passo é:',['Pausar','Gritar','Punir','Ignorar para sempre'],0,2],['Dizer não com respeito inclui:',['Explicar o motivo e buscar alternativa','Sumir','Culpar a pessoa','Prometer e não cumprir'],0,2]]};

CURSOS.pdi={prog:'Gerentes de Loja',ft:'palma',n:'Construção de PDI',p:'lider',ic:'FaSeedling',cor:'#5f7254',d:'Transformar a avaliação em metas, ações e prazos de verdade.',F:[
{t:'Ponto de partida',m:'Mapa na mão',c:[
['O que é PDI','<b>PDI</b> é o Plano de Desenvolvimento Individual. Ele responde três perguntas: onde estou, aonde quero chegar e o que vou fazer para chegar lá.','Não é uma lista de defeitos. É um plano de crescimento.'],
['De quem é o PDI','O colaborador é o dono do plano. O líder apoia, dá oportunidade e acompanha. A empresa oferece recursos.','PDI feito só pelo chefe costuma ficar na gaveta.'],
['Escolha poucos focos','Use a avaliação, os feedbacks e os objetivos da pessoa. Escolha um ponto forte para ampliar e um ou dois pontos para desenvolver.','Três focos bem feitos valem mais do que dez no papel.']],
a:[{k:'p',q:'Ligue a pergunta à parte do plano.',i:[['Onde estou?','Avaliação e feedbacks'],['Aonde quero chegar?','Objetivo de desenvolvimento'],['O que vou fazer?','Ações e prazos'],['Como vou saber?','Evidências de progresso']],e:'Sem uma destas partes, o plano fica solto.'},
{k:'q',q:'Quem é o dono do PDI?',o:['O RH','O próprio colaborador','O dono da empresa','O consultor'],r:1,e:'O líder apoia, mas quem conduz é a própria pessoa.'}],f:'Boas práticas de gestão de desempenho e desenvolvimento'},
{t:'Metas e ações',m:'Construtor de metas',c:[
['Meta SMART','Uma meta clara é específica, mensurável (dá para medir), alcançável, relevante e com prazo.','Vaga: “melhorar no atendimento”. SMART: “aplicar o roteiro de atendimento em todas as vendas até 30 de abril e revisar com o líder toda sexta”.'],
['Aprender de três jeitos','Combine <b>prática</b> (projetos, desafios), <b>pessoas</b> (mentoria, feedback) e <b>estudo</b> (cursos, leitura). A proporção 70, 20 e 10 é uma referência conhecida, e não uma regra exata.','Curso de liderança + conduzir a reunião semanal + conversa com um mentor.'],
['Combine a evidência','Defina como vocês vão perceber a mudança: um resultado, uma entrega ou um comportamento observado.','“Conduzir três reuniões com pauta e ata” é fácil de verificar.']],
a:[{k:'c',q:'Meta clara ou vaga?',g:['Clara','Vaga'],i:[['“Conduzir a reunião semanal, com pauta, até 30 de junho”',0],['“Ser um líder melhor”',1],['“Concluir o curso de Excel até 15 de maio e montar o relatório do setor”',0],['“Ter mais atitude”',1]],e:'Se não dá para saber quando terminou, a meta está vaga.'},
{k:'c',q:'Que tipo de aprendizagem é?',g:['Prática','Pessoas','Estudo'],i:[['Assumir um projeto novo',0],['Conversar com um mentor',1],['Fazer um curso on-line',2],['Receber feedback do líder',1],['Substituir o líder nas férias',0]],e:'O melhor plano mistura os três.'}],f:'Doran (1981), metas SMART; modelo 70-20-10 como referência'},
{t:'Acompanhar',m:'Jardineiro do talento',c:[
['Marque encontros','Uma conversa curta por mês mantém o plano vivo: o que avançou, o que travou, o que muda.','15 minutos na agenda, sem cancelar.'],
['Ajuste sem culpa','A realidade muda, e o plano também. Rever uma ação não é fracasso. Abandonar sem conversar, sim.','O curso foi cancelado? Troque por uma leitura e uma prática.'],
['Reconheça o progresso','Mostre a evolução com exemplos. Reconhecimento específico dá energia para continuar.','“Na reunião de hoje, você ouviu todos antes de decidir. Isso estava no seu plano.”']],
a:[{k:'o',q:'Ordene a construção do PDI.',i:['Olhar a avaliação e os feedbacks','Escolher um ou dois focos','Definir metas, ações e prazos','Acompanhar todo mês','Reconhecer e atualizar'],e:'É um ciclo, não um formulário anual.'},
{k:'d',q:'<b>Caso fictício.</b> Rafael não fez nada do PDI em dois meses.',o:[['Digo que ele não quer crescer.',0,'Rafael desistiu do plano.'],['Pergunto o que travou, revejo as ações com ele e combinamos um primeiro passo para esta semana.',1,'O plano estava grande demais. Com um passo pequeno, ele retomou.'],['Faço o PDI por ele.',0,'O plano ficou bonito, mas deixou de ser dele.']]}],f:'Boas práticas de gestão de desempenho e desenvolvimento'}],
P:[['PDI é:',['Uma punição','Um plano de desenvolvimento individual','Uma avaliação anual','Um contrato'],1,0],['Quantos focos escolher?',['Dez','Um ou dois por vez','Nenhum','Todos'],1,0],['Meta SMART precisa ter:',['Prazo e forma de medir','Palavras difíceis','Sigilo','Muitas páginas'],0,1],['Assumir um projeto novo é aprender por:',['Estudo','Prática','Sorte','Leitura'],1,1],['O acompanhamento ideal é:',['Só no fim do ano','Frequente e curto','Nunca','Quando der problema'],1,2],['Se uma ação não deu certo:',['Abandonar tudo','Culpar alguém','Rever e ajustar','Esconder'],2,2]]};

CURSOS.vendas={ft:'flor',n:'Atendimento que encanta e vende',p:'loja',ic:'FaShoppingBag',cor:'#f1b241',d:'Receber, entender, oferecer e fidelizar na loja de moda circular.',F:[
{t:'Receber bem',m:'Anfitrião da loja',c:[
['Os primeiros segundos','Olhe, sorria e cumprimente. Dê espaço e mostre que está disponível. A pessoa precisa se sentir bem-vinda, e não vigiada.','“Oi, seja bem-vindo! Fique à vontade. Meu nome é Léo, se precisar.”'],
['Atenda todos igual','Não julgue pela roupa, pela idade, pela cor, pelo corpo ou pelo sotaque. Discriminar é errado e pode ser crime.','Quem entrou “só para olhar” pode voltar muitas vezes.'],
['Loja pronta também atende','Peças organizadas, provador limpo, luz boa e corredor livre fazem parte do atendimento.','Antes de abrir, faça o caminho do cliente, da porta ao provador.']],
a:[{k:'c',q:'Aproxima ou afasta o cliente?',g:['Aproxima','Afasta'],i:[['Cumprimentar e dar espaço',0],['Seguir o cliente pela loja sem falar',1],['Ficar no celular atrás do balcão',1],['Apresentar-se pelo nome',0],['Dizer “esse não é para o seu corpo”',1]],e:'Pequenos gestos decidem se a pessoa fica ou vai embora.'},
{k:'q',q:'O cliente diz: “Só estou olhando”. O melhor é:',o:['Insistir','Ir embora de perto e não voltar','Dizer “fique à vontade”, mostrar disponibilidade e observar o interesse','Avisar que vai fechar'],r:2,e:'Respeite o espaço e volte com algo útil quando ele demonstrar interesse.'}],f:'Boas práticas de atendimento no varejo; Lei 7.716/1989 (discriminação)'},
{t:'Entender e oferecer',m:'Consultor de estilo',c:[
['Pergunte antes de oferecer','Perguntas abertas revelam a necessidade: ocasião, estilo, tamanho, conforto. Escute mais do que fala.','“Para qual ocasião você procura?” funciona melhor que “posso ajudar?”.'],
['Fale de benefício','<b>Característica</b> é o que a peça tem. <b>Benefício</b> é o que ela faz pelo cliente.','Característica: tecido leve. Benefício: não esquenta no trabalho.'],
['Conte a história da peça','No upcycling, cada peça tem origem e transformação. Conte com verdade. Se não souber, verifique.','“Esta jaqueta nasceu de tecidos reaproveitados. Por isso não existe outra igual.”']],
a:[{k:'c',q:'Característica ou benefício?',g:['Característica','Benefício'],i:[['Tem dois bolsos internos',0],['Você leva o celular com segurança',1],['Tecido de algodão',0],['É confortável para passar o dia',1]],e:'Junte os dois: “tem bolso interno, então seu celular fica seguro”.'},
{k:'o',q:'Ordene o atendimento.',i:['Receber','Perguntar e ouvir','Mostrar opções e benefícios','Tirar dúvidas','Fechar e agradecer'],e:'Pular a escuta aumenta a chance de oferecer a peça errada.'}],f:'Boas práticas de vendas consultivas'},
{t:'Dúvidas, fechamento e retorno',m:'Cliente para sempre',c:[
['Objeção é dúvida','“Está caro” pode querer dizer “ainda não entendi o valor”. Acolha, pergunte e explique. Não discuta.','“Entendo. Posso te mostrar como ela foi feita e quanto dura?”'],
['Venda adicional com cuidado','Sugira algo que combine e que faça sentido. Empurrar produto derruba a confiança.','“Essa camisa fica ótima com a calça que você escolheu. Quer provar?”'],
['Troca e reclamação','Ouça, peça desculpas pelo transtorno, explique as opções e resolva dentro da política da loja e do Código de Defesa do Consumidor. Problema bem resolvido traz o cliente de volta.','Se não puder decidir, diga quem decide e quando ele terá resposta.']],
a:[{k:'d',q:'Um cliente volta irritado com uma peça com a costura aberta.',o:[['“Você deve ter usado errado.”',0,'Ele fez uma reclamação pública e não voltou mais.'],['“Sinto muito por isso. Vou verificar a peça e te mostrar as opções agora.”',1,'O problema foi resolvido na hora, e ele ainda levou outra peça.'],['“Só com a gerente, volte outro dia.”',0,'Ele saiu com a sensação de abandono.']]},
{k:'q',q:'O cliente diz “está caro”. Primeira atitude:',o:['Dar desconto','Discordar','Acolher e entender o que ele está comparando','Mostrar a porta'],r:2,e:'Sem entender a dúvida, qualquer resposta é um chute.'}],f:'Lei 8.078/1990 (Código de Defesa do Consumidor), arts. 18 e 26'}],
P:[['No início do atendimento:',['Dar espaço e mostrar disponibilidade','Oferecer a peça mais cara','Ficar no celular','Seguir o cliente'],0,0],['Julgar o cliente pela aparência é:',['Técnica de venda','Discriminação','Agilidade','Normal'],1,0],['“Não esquenta no trabalho” é:',['Característica','Benefício','Objeção','Preço'],1,1],['Pergunta aberta:',['“É para você?”','“Gostou?”','“Para qual ocasião você procura?”','“Vai levar?”'],2,1],['Objeção é:',['Ofensa','Uma dúvida que precisa ser entendida','Fim da venda','Reclamação formal'],1,2],['Reclamação bem resolvida:',['Não muda nada','Pode trazer o cliente de volta','É perda de tempo','Deve ser evitada'],1,2]]};

CURSOS.indicadores={ft:'preto',n:'Gestão de indicadores e metas',p:'loja',ic:'FaChartLine',cor:'#713127',d:'Ler conversão, ticket, turnover e faltas, e agir sobre eles.',F:[
{t:'Indicadores de venda',m:'Leitor de números',c:[
['Para que servem','<b>Indicador</b> é um número que mostra como as coisas estão indo. Meta é aonde se quer chegar. O número não resolve nada sozinho: ele mostra onde olhar.','O termômetro não cura a febre, mas avisa.'],
['Conversão e ticket médio','<b>Conversão</b> = vendas ÷ pessoas que entraram × 100. <b>Ticket médio</b> = faturamento ÷ número de vendas.','100 pessoas entraram e 20 compraram: conversão de 20%. R$ 4.000 em 20 vendas: ticket de R$ 200.'],
['Peças por atendimento','<b>PA</b> = peças vendidas ÷ número de vendas. Mostra se o time oferece combinações.','30 peças em 20 vendas: PA de 1,5.']],
a:[{k:'q',q:'Entraram 80 pessoas e houve 16 vendas. Qual é a conversão?',o:['16%','20%','50%','80%'],r:1,e:'16 ÷ 80 = 0,20, ou seja, 20%.'},
{k:'q',q:'Faturamento de R$ 3.000 em 15 vendas. Qual é o ticket médio?',o:['R$ 150','R$ 200','R$ 300','R$ 450'],r:1,e:'3.000 ÷ 15 = 200.'},
{k:'p',q:'Ligue o indicador ao que ele mostra.',i:[['Conversão','Quantos visitantes compram'],['Ticket médio','Quanto vale cada venda'],['PA','Quantas peças por venda']],e:'Cada um aponta para uma ação diferente.'}],f:'Fórmulas usuais de indicadores do varejo. Os números são exemplos'},
{t:'Indicadores de pessoas',m:'Olhar para o time',c:[
['Turnover','É a rotatividade: entradas e saídas de pessoas. Uma fórmula comum: (admissões + desligamentos) ÷ 2 ÷ total de pessoas × 100.','2 entradas e 4 saídas em um time de 30: (6 ÷ 2) ÷ 30 = 10%.'],
['Absenteísmo','São as faltas e os atrasos. Fórmula comum: horas perdidas ÷ horas previstas × 100.','40 horas perdidas em 2.000 previstas: 2%.'],
['Número pede conversa','Falta alta pode indicar doença, sobrecarga, clima ruim ou transporte. Antes de cobrar, entenda. Dados de saúde são sigilosos.','Compare meses e setores, e não pessoas em público.']],
a:[{k:'q',q:'3 admissões e 3 desligamentos em um time de 30 pessoas. Qual é o turnover?',o:['3%','6%','10%','20%'],r:2,e:'(3 + 3) ÷ 2 = 3. E 3 ÷ 30 = 10%.'},
{k:'d',q:'As faltas do setor dobraram em um mês.',o:[['Exponho no mural quem mais faltou.',0,'Além de constranger, a causa continuou escondida.'],['Olho a escala, converso em particular e busco a causa com o RH.',1,'A escala nova não combinava com o transporte. O horário foi ajustado.'],['Espero o próximo mês.',0,'As faltas aumentaram e a equipe ficou sobrecarregada.']]}],f:'Fórmulas usuais de gestão de pessoas. A Muda pode adotar outra, confirme com o RH'},
{t:'Do número à ação',m:'Gestor de resultado',c:[
['Pergunte por quê','Conversão baixa? Pode ser atendimento, falta de tamanho, preço ou fluxo maior. Olhe a loja antes de concluir.','Muitos provam e não levam? Investigue tamanho e provador.'],
['Escolha uma ação por vez','Defina ação, responsável, prazo e como vai medir. Mudou tudo junto? Não dá para saber o que funcionou.','Esta semana: oferecer uma combinação em cada venda. Medir o PA na sexta.'],
['Compartilhe com o time','Mostre o número de forma simples, comemore o avanço e peça ideias. Meta sem conversa vira pressão.','Cinco minutos no início do turno, com um número e um combinado.']],
a:[{k:'p',q:'Ligue o problema à primeira ação.',i:[['Conversão baixa','Observar a abordagem e o estoque'],['PA baixo','Treinar sugestão de combinações'],['Faltas em alta','Rever a escala e ouvir a equipe'],['Muitas saídas','Conversar sobre clima e liderança']],e:'O indicador certo leva à pergunta certa.'},
{k:'o',q:'Ordene o ciclo.',i:['Olhar o número','Entender a causa','Escolher uma ação','Medir de novo'],e:'Se não melhorou, volte à causa.'}],f:'Ciclo PDCA aplicado à gestão de resultados'}],
P:[['Conversão mede:',['Quantos visitantes compram','O lucro','As faltas','O estoque'],0,0],['Ticket médio é:',['Faturamento ÷ vendas','Vendas ÷ faturamento','Peças ÷ clientes','Lucro ÷ mês'],0,0],['Turnover mostra:',['Vendas','Rotatividade de pessoas','Fluxo na loja','Preço'],1,1],['Faltas em alta pedem primeiro:',['Exposição no mural','Entender a causa','Corte de pessoal','Nada'],1,1],['Um bom plano tem:',['Só a meta','Ação, responsável, prazo e medida','Muitas ações juntas','Segredo'],1,2],['O indicador serve para:',['Culpar','Mostrar onde olhar','Enfeitar relatório','Assustar'],1,2]]};

CURSOS.avaliacao={ft:'palma',n:'Avaliação de desempenho para gestores',p:'lider',ic:'FaClipboardCheck',cor:'#cb4f36',d:'Avaliar com critério, evitar injustiças e dar uma boa devolutiva.',F:[
{t:'Avaliar com fatos',m:'Avaliador justo',c:[
['Para que avaliar','Avaliação serve para reconhecer, corrigir a rota e planejar o desenvolvimento. Não é prova surpresa, nem acerto de contas.','Nada na avaliação deveria ser novidade para o colaborador.'],
['Use evidências','Registre fatos ao longo do período: entregas, comportamentos, resultados. Memória engana.','“Em março, reorganizou o estoque e reduziu as peças perdidas” vale mais que “é bom funcionário”.'],
['Avalie o trabalho, não a pessoa','Compare com o que foi combinado para a função. Vida pessoal, saúde, gravidez, religião e idade não são critério.','Afastamento por saúde não é baixo desempenho.']],
a:[{k:'c',q:'Evidência ou impressão?',g:['Evidência','Impressão'],i:[['Entregou 9 dos 10 relatórios no prazo',0],['Parece desmotivado',1],['Treinou dois colegas em maio',0],['Não tem perfil',1]],e:'Impressão pode ser um começo, mas precisa de fatos.'},
{k:'q',q:'O que pode ser usado como critério?',o:['Licença médica','Entregas combinadas para a função','Religião','Amizade com a equipe'],r:1,e:'Usar características pessoais é discriminação.'}],f:'Lei 9.029/1995 (discriminação no trabalho); boas práticas de avaliação'},
{t:'Fugir das armadilhas',m:'Olhar sem filtro',c:[
['Vieses mais comuns','<ul><li><b>Halo:</b> uma qualidade contamina tudo.</li><li><b>Horn:</b> um defeito contamina tudo.</li><li><b>Recência:</b> só o último mês conta.</li><li><b>Semelhança:</b> nota maior para quem parece comigo.</li><li><b>Tendência central:</b> todo mundo na média.</li></ul>','Viés é um atalho do cérebro. Todos temos.'],
['Como se proteger','Avalie um critério por vez, para todos. Releia seus registros do período inteiro. Peça exemplo para cada nota.','Se não há exemplo, a nota ainda não está pronta.'],
['Calibração','É a conversa entre gestores para alinhar critérios, para que um “bom” em um setor signifique o mesmo em outro.','Pergunta útil: “que fato sustenta esta nota?”.']],
a:[{k:'c',q:'Qual é o viés?',g:['Halo','Recência','Semelhança','Tendência central'],i:[['“É tão simpático que dei nota máxima em tudo”',0],['“Errou na semana passada, então o ano foi ruim”',1],['“Ele estudou onde eu estudei, é excelente”',2],['“Dei 3 para todos, para evitar conflito”',3]],e:'Dar nome ao viés já ajuda a controlá-lo.'},
{k:'q',q:'Na calibração, a pergunta mais útil é:',o:['“Você gosta dele?”','“Que fato sustenta esta nota?”','“Quanto ele ganha?”','“Quem reclamou?”'],r:1,e:'Fatos permitem comparar com justiça.'}],f:'Literatura de psicologia organizacional sobre vieses de avaliação'},
{t:'A devolutiva',m:'Conversa que desenvolve',c:[
['Prepare','Reserve tempo e lugar. Separe dois pontos fortes e um ou dois pontos a desenvolver, com exemplos.','Desligue o celular. A pessoa percebe.'],
['Conduza como diálogo','Comece pedindo a autoavaliação. Mostre os fatos, ouça, combine próximos passos. Não compare com colegas.','“Como você avalia seu semestre?”'],
['Feche com um plano','Termine com uma ou duas ações, prazo e data da próxima conversa. É aqui que nasce o PDI.','“Vamos conversar de novo no dia 10?”']],
a:[{k:'o',q:'Ordene a devolutiva.',i:['Explicar o objetivo da conversa','Ouvir a autoavaliação','Apresentar fatos e pontos fortes','Falar do que desenvolver','Combinar o plano e a próxima conversa'],e:'Ouvir primeiro diminui a defesa.'},
{k:'d',q:'O colaborador discorda da nota e fica nervoso.',o:[['“A nota é essa e pronto.”',0,'Ele saiu sem entender e perdeu a confiança.'],['“Quero te ouvir. Que fatos você acha que faltaram?”',1,'Ele trouxe um projeto esquecido. A nota foi revista com critério.'],['Aumento a nota para ele se acalmar.',0,'A avaliação perdeu o sentido para todos.']]}],f:'Boas práticas de devolutiva e desenvolvimento'}],
P:[['A avaliação deve se basear em:',['Impressões','Fatos do período inteiro','Boatos','Simpatia'],1,0],['Licença por saúde é:',['Baixo desempenho','Motivo de nota menor','Algo que não pode ser usado como critério','Falta grave'],2,0],['Considerar só o último mês é viés de:',['Halo','Recência','Semelhança','Horn'],1,1],['Calibração serve para:',['Alinhar critérios entre gestores','Punir','Reduzir salário','Escolher amigos'],0,1],['A devolutiva começa bem quando:',['O gestor só fala','A pessoa faz sua autoavaliação','Há plateia','É por mensagem'],1,2],['No fim da devolutiva deve haver:',['Um plano com prazo','Uma ameaça','Silêncio','Comparação com colegas'],0,2]]};

CURSOS.inovacao={ft:'flor',n:'Inovação e melhoria contínua',p:'lider',ic:'FaLightbulb',cor:'#f1b241',d:'Testar melhorias simples no processo e na experiência do cliente.',F:[
{t:'Inovar é melhorar',m:'Curioso de plantão',c:[
['Inovação não é só tecnologia','Inovar é fazer algo novo que gera valor. Pode ser um jeito mais simples de separar retalhos ou de receber o cliente.','Etiquetar as caixas por cor pode economizar horas de procura.'],
['Comece pelo problema','Antes da solução, descreva o problema: o que acontece, com quem, quantas vezes e que efeito tem.','“Falta organização” é vago. “Levamos 12 minutos para achar um tamanho no estoque” dá para melhorar.'],
['Todo mundo tem ideia','Quem faz o trabalho todo dia enxerga o que ninguém vê. O líder cria espaço seguro para falar e errar pequeno.','“O que te atrapalha todo dia e que a gente poderia resolver?”']],
a:[{k:'c',q:'Problema bem descrito ou vago?',g:['Bem descrito','Vago'],i:[['“Três clientes por dia desistem por falta de provador livre”',0],['“O atendimento está ruim”',1],['“O corte espera 40 minutos pelo tecido, duas vezes por semana”',0],['“Precisamos inovar”',1]],e:'Problema bem descrito é meio caminho andado.'},
{k:'q',q:'Alguém traz uma ideia que parece estranha. O líder:',o:['Ri','Diz “sempre foi assim”','Pergunta que problema ela resolve e como testar','Ignora'],r:2,e:'A forma de receber a primeira ideia define se haverá uma segunda.'}],f:'Conceitos de melhoria contínua (kaizen)'},
{t:'Testar pequeno',m:'Cientista do dia a dia',c:[
['Ciclo PDCA','<b>P</b>lanejar, fazer (<b>D</b>o), <b>C</b>hecar e <b>A</b>gir. É um jeito simples de testar e aprender.','Planejar: etiquetas por tamanho. Fazer: uma prateleira. Checar: medir o tempo. Agir: ampliar ou ajustar.'],
['Teste barato e rápido','Teste em um setor, por uma semana, com uma medida antes e outra depois. Se der errado, o custo é pequeno.','Uma prateleira, e não o estoque inteiro.'],
['Errar faz parte, repetir não','Um teste que não funcionou ensina algo, desde que vocês registrem o que aprenderam.','“A cor confundiu quem tem daltonismo. Vamos usar letra também.”']],
a:[{k:'p',q:'Ligue cada etapa ao exemplo.',i:[['Planejar','Definir o teste e a medida'],['Fazer','Testar em uma prateleira'],['Checar','Comparar o tempo antes e depois'],['Agir','Ampliar ou ajustar']],e:'Depois de agir, o ciclo recomeça.'},
{k:'d',q:'O time quer mudar todo o layout da loja no sábado de maior movimento.',o:[['Vamos em frente, com coragem!',0,'A loja virou confusão e as vendas caíram.'],['Testamos um canto, na terça, medindo o resultado, e depois decidimos.',1,'O teste mostrou um ajuste necessário. A mudança completa deu certo.'],['Melhor não mexer em nada.',0,'O time desanimou e parou de sugerir.']]}],f:'Ciclo PDCA (Shewhart e Deming)'},
{t:'Inovar na moda circular',m:'Criador circular',c:[
['Limite vira criatividade','No upcycling, o material disponível guia a criação. A pergunta muda de “do que preciso?” para “o que dá para fazer com o que tenho?”.','Sobras da mesma cor podem virar uma linha pequena.'],
['Ouça o cliente','Elogios, trocas e perguntas são pistas de melhoria. Anote as palavras que ele usa.','Cinco pessoas pediram bolso? Vale testar.'],
['Compartilhe o que funcionou','Conte o antes e o depois, com número e com o nome de quem ajudou, se a pessoa concordar. Boa ideia precisa circular.','“Tempo de busca: de 12 para 5 minutos, com a ideia do time do estoque.”']],
a:[{k:'q',q:'Sobraram retalhos pequenos da mesma cor. Melhor primeira pergunta:',o:['Onde jogo fora?','O que dá para fazer com isso?','Quem errou o corte?','Quanto custou?'],r:1,e:'No upcycling, o material é o ponto de partida.'},
{k:'o',q:'Ordene o caminho da melhoria.',i:['Descrever o problema','Ouvir ideias','Testar pequeno','Medir o resultado','Compartilhar e ampliar'],e:'Uma melhoria simples por mês muda um setor em um ano.'}],f:'Conceitos de melhoria contínua e economia circular'}],
P:[['Inovar é:',['Só comprar tecnologia','Fazer algo novo que gera valor','Mudar tudo','Copiar'],1,0],['Primeiro passo:',['Descrever o problema','Comprar a solução','Escolher o culpado','Fazer um evento'],0,0],['No PDCA, o C significa:',['Comprar','Checar','Cortar','Cobrar'],1,1],['Um bom teste é:',['Grande e caro','Pequeno, rápido e medido','Secreto','Sem medida'],1,1],['No upcycling, a criação parte:',['Do material disponível','Do tecido novo','Da sorte','Do preço'],0,2],['Depois que a ideia funcionou:',['Guardar segredo','Compartilhar e ampliar','Esquecer','Trocar logo por outra'],1,2]]};

CURSOS.lentes={ft:'preto',n:'Pensamento estratégico, tático e operacional',p:'lider',ic:'FaBinoculars',cor:'#713127',d:'As três lentes para sair do modo apaga-incêndio.',F:[
{t:'As três lentes',m:'Visão tripla',c:[
['Três níveis de olhar','<b>Estratégico:</b> aonde queremos chegar e por quê (longo prazo). <b>Tático:</b> como cada área vai contribuir (médio prazo). <b>Operacional:</b> o que será feito hoje (curto prazo).','Estratégia: ser referência em moda circular. Tática: treinar a equipe da loja. Operação: contar a história da peça em cada venda.'],
['Todo líder usa as três','O encarregado passa mais tempo no operacional, e tudo bem. O problema é nunca levantar a cabeça.','Reserve 30 minutos por semana para pensar no mês, e não no dia.'],
['O modo apaga-incêndio','Quando tudo é urgente, resolvemos sintomas e o problema volta. As três lentes ajudam a achar a causa.','Falta de peça toda sexta não é azar, é planejamento.']],
a:[{k:'c',q:'Em qual lente está?',g:['Estratégica','Tática','Operacional'],i:[['Definir aonde a empresa quer chegar em três anos',0],['Montar o plano de treinamento do trimestre',1],['Organizar a escala de hoje',2],['Escolher em que mercado atuar',0],['Repor a arara',2],['Distribuir as metas do mês entre as lojas',1]],e:'Uma lente completa a outra.'},
{k:'q',q:'O mesmo problema volta toda semana. Isso indica:',o:['Falta de sorte','Que é preciso subir a lente e buscar a causa','Que o time é ruim','Que é normal'],r:1,e:'Repetição é sinal de causa não resolvida.'}],f:'Níveis clássicos de planejamento em administração'},
{t:'Decidir melhor',m:'Decisor consciente',c:[
['Antes de decidir','Pergunte: qual é o problema real? Que dados tenho? Que opções existem? Qual é o risco de cada uma? Quem será afetado?','Duas opções a mais já melhoram uma decisão.'],
['Decidir sob pressão','Separe o que precisa de resposta agora do que pode esperar uma hora. Decisão que dá para desfazer pode ser rápida. A que não dá pede mais cuidado.','Trocar a vitrine dá para desfazer. Demitir alguém, não.'],
['Priorize pelo impacto','Pergunte: isto ajuda qual objetivo? Se não ajuda nenhum, por que estamos fazendo?','Dizer não a uma tarefa é dizer sim a outra.']],
a:[{k:'c',q:'Dá para desfazer com facilidade?',g:['Sim, decida rápido','Não, pense mais'],i:[['Mudar a ordem da arara',0],['Assinar um contrato longo',1],['Testar um novo horário de reunião',0],['Desligar um colaborador',1]],e:'Guarde a energia para as decisões difíceis de reverter.'},
{k:'o',q:'Ordene uma boa decisão.',i:['Entender o problema','Reunir dados','Comparar opções e riscos','Decidir e comunicar o motivo','Acompanhar o resultado'],e:'Comunicar o motivo é parte da decisão.'}],f:'Conceitos de tomada de decisão em gestão'},
{t:'Da estratégia à rotina',m:'Conector de propósito',c:[
['Traduza para o time','A equipe precisa saber como o trabalho de hoje ajuda o objetivo maior. Use palavras simples.','“Revisar a costura garante que a peça dure. É isso que nos faz circulares.”'],
['Crie uma rotina das lentes','Diário: operação. Semanal: prioridades e causas. Mensal: resultados e próximos passos.','Sexta, 30 minutos: o que se repetiu nesta semana?'],
['Combine e acompanhe','Escolha no máximo três prioridades, com responsável e data. Mais do que isso, nada é prioridade.','Escreva as três em um lugar que todos vejam.']],
a:[{k:'p',q:'Ligue o ritmo à pergunta.',i:[['Todo dia','O que precisa sair hoje?'],['Toda semana','O que se repetiu e por quê?'],['Todo mês','Estamos mais perto do objetivo?']],e:'Pequenos rituais tiram o líder do improviso.'},
{k:'d',q:'Você passou a semana resolvendo urgências. Na sexta, sobra meia hora.',o:[['Resolvo mais uma urgência.',0,'Na segunda, os mesmos problemas voltaram.'],['Listo o que se repetiu e escolho uma causa para atacar na semana seguinte.',1,'Em um mês, uma das urgências desapareceu.'],['Vou embora sem olhar.',0,'Descansar é bom, mas a causa ficou esperando.']]}],f:'Boas práticas de rotina de gestão'}],
P:[['A lente estratégica olha para:',['O dia de hoje','O longo prazo e o porquê','A escala','A arara'],1,0],['Montar o plano do trimestre é:',['Tático','Operacional','Pessoal','Urgente'],0,0],['Decisão difícil de desfazer pede:',['Pressa','Mais cuidado e dados','Sorteio','Silêncio'],1,1],['Antes de decidir, é bom:',['Comparar opções e riscos','Seguir o primeiro impulso','Esperar alguém decidir','Evitar dados'],0,1],['Prioridades por vez:',['No máximo três','Dez','Todas','Nenhuma'],0,2],['Problema que se repete pede:',['Mais esforço igual','Atacar a causa','Trocar o time','Esquecer'],1,2]]};

CURSOS.soft={ft:'tecidos',n:'Soft skills',p:'lider',ic:'FaPuzzlePiece',cor:'#acb586',d:'Escuta, empatia, influência e trabalho em equipe.',F:[
{t:'Escuta e empatia',m:'Ouvido atento',c:[
['O que são soft skills','São as habilidades de <b>comportamento</b>: ouvir, conversar, cooperar, lidar com emoções. As <b>hard skills</b> são as técnicas, como costurar, vender ou usar uma planilha. Um bom líder precisa das duas.','Fechar o caixa é técnica. Acalmar a equipe em dia cheio é soft skill.'],
['Escutar é mais que ouvir','Pare o que está fazendo, olhe para a pessoa, não interrompa e repita com as suas palavras o que entendeu. Só depois responda.','“Deixa eu ver se entendi: a peça chegou sem etiqueta e isso atrasou a separação. É isso?”'],
['Empatia não é concordar','<b>Empatia</b> é tentar entender o que o outro sente e precisa. Você pode compreender a pessoa e, mesmo assim, manter um limite.','“Entendo que ficou difícil para você. O horário continua valendo, então vamos pensar em como resolver.”']],
a:[{k:'c',q:'Isso é escuta de verdade?',g:['Escuta','Não é escuta'],i:[['Guardar o celular durante a conversa',0],['Terminar a frase pelo outro',1],['Repetir o que entendeu para confirmar',0],['Pensar na resposta enquanto o outro fala',1],['Fazer uma pergunta para entender melhor',0]],e:'Quem se sente ouvido fala antes de o problema crescer.'},
{k:'d',q:'<b>Caso fictício.</b> Marcos diz: “Não estou dando conta”.',o:[['“Todo mundo aqui está cheio de trabalho.”',0,'Marcos se calou. O atraso só apareceu na véspera da entrega.'],['“Deixa que eu faço tudo.”',0,'O alívio durou um dia, e você ficou sobrecarregado.'],['“Me conta o que está pesando mais. Depois a gente vê o que muda.”',1,'Vocês descobriram duas tarefas repetidas e reorganizaram a semana.']]}],f:'Carl Rogers, escuta ativa; Daniel Goleman, inteligência emocional'},
{t:'Emoções e influência',m:'Cabeça fria',c:[
['Perceba antes de reagir','Emoção não se desliga. O que dá para escolher é a reação. Perceba o sinal no corpo, respire, dê nome ao que sente e só então responda.','“Estou irritado. Vou responder essa mensagem daqui a dez minutos.”'],
['Influência não é cargo','O cargo faz a pessoa cumprir. A confiança faz a pessoa querer participar. Ela nasce de coerência, respeito e palavra cumprida.','Quem cobra pontualidade e chega no horário não precisa repetir a regra.'],
['Convença com motivo','Explique o porquê, mostre um exemplo, ouça as dúvidas e ajuste o que fizer sentido. Pressão e chantagem não são influência.','“Conferir a peça agora leva um minuto. No mês passado, tivemos retrabalho por falta disso.”']],
a:[{k:'o',q:'Um cliente gritou com você. Ordene a sua reação.',i:['Perceber o sinal no corpo','Respirar e fazer uma pausa','Dar nome ao que está sentindo','Escolher o que dizer','Responder com calma'],e:'A pausa de poucos segundos evita horas de conserto.'},
{k:'c',q:'Influência ou pressão?',g:['Influência','Pressão'],i:[['Explicar o motivo da mudança',0],['“Faz porque eu mandei”',1],['Dar o exemplo',0],['Ameaçar trocar a pessoa',1],['Ouvir as dúvidas e ajustar',0]],e:'Pressão some quando você vira as costas. Influência fica.'}],f:'Daniel Goleman, Inteligência Emocional (1995)'},
{t:'Trabalho em equipe',m:'Costura coletiva',c:[
['Equipe tem objetivo comum','Um grupo divide o espaço. Uma <b>equipe</b> divide um objetivo, combina papéis e se ajuda para chegar lá.','Loja, ateliê e galpão fazem parte do caminho da mesma peça.'],
['Segurança para falar','Quando as pessoas podem perguntar, discordar e admitir um erro sem humilhação, os problemas aparecem cedo. Isso se chama <b>segurança psicológica</b>.','“Errei o corte de duas peças” dito na hora salva o resto do lote.'],
['Combinados claros','Diga quem faz, o que faz, até quando e como avisa se travar. Boa vontade sem combinado vira confusão.','“Léo separa, Nádia confere, Rui embala. Travou? Avisa no grupo na hora.”']],
a:[{k:'p',q:'Ligue a atitude do líder ao efeito na equipe.',i:[['Agradecer quem avisa um erro','Problemas aparecem cedo'],['Definir quem faz o quê','Menos confusão'],['Dividir o objetivo com todos','Todos remam para o mesmo lado'],['Ouvir opiniões diferentes','Decisões mais completas']],e:'Equipe forte se constrói em gestos repetidos.'},
{k:'q',q:'Um colaborador admite um erro na frente do grupo. O melhor é:',o:['Fazer piada para aliviar','Agradecer o aviso, resolver e conversar sobre a causa','Dar bronca para servir de exemplo','Fingir que não ouviu'],r:1,e:'Se avisar custa caro, da próxima vez ninguém avisa.'}],f:'Amy Edmondson (1999), segurança psicológica em equipes'}],
P:[['Qual destas é uma soft skill?',['Usar planilha','Operar a máquina','Escutar com atenção','Emitir nota'],2,0],['Empatia é:',['Concordar com tudo','Tentar entender o que o outro sente e precisa','Sentir pena','Evitar limites'],1,0],['Diante de uma emoção forte, o primeiro passo é:',['Perceber e fazer uma pausa','Responder na hora','Sair sem avisar','Fingir que não sente'],0,1],['A influência de um líder nasce de:',['Cargo alto','Tom de voz','Ameaça','Confiança e coerência'],3,1],['Segurança psicológica é poder:',['Trabalhar sem metas','Falar de erros e dúvidas sem humilhação','Evitar conversas difíceis','Escolher o próprio horário'],1,2],['Um bom combinado diz:',['Quem faz, o quê e até quando','Que todos ajudem','Que se dê um jeito','Quem levará a culpa'],0,2]]};

CURSOS.inspira={ft:'flor',n:'Liderança inspiradora',p:'lider',ic:'FaStar',cor:'#f1b241',d:'Engajar, motivar e valorizar as pessoas.',F:[
{t:'Propósito e exemplo',m:'Dono do porquê',c:[
['Inspirar não é discursar','Inspirar é ajudar a pessoa a ver <b>sentido</b> no que faz. Frase bonita sem atitude vira ruído.','Mostrar ao ateliê a foto do cliente usando a peça que saiu dali.'],
['Ligue a tarefa ao resultado','Explique para quem o trabalho serve e o que muda quando ele é bem feito.','“Cada tecido que você separa certo vira peça nova, e não vira lixo.”'],
['O exemplo fala primeiro','A equipe repara mais no que você faz do que no que você diz. Coerência vem antes da cobrança.','Se o combinado é ouvir sem celular, o seu fica guardado primeiro.']],
a:[{k:'c',q:'Dá sentido ou só dá ordem?',g:['Dá sentido','Só dá ordem'],i:[['“Esta conferência evita que o cliente receba peça com defeito.”',0],['“Confere aí e pronto.”',1],['“Vai logo.”',1],['“A vitrine conta a nossa história para quem passa.”',0]],e:'Uma frase a mais explica o porquê e muda o cuidado com a tarefa.'},
{k:'q',q:'O que mais enfraquece um líder inspirador?',o:['Admitir que não sabe algo','Pedir ajuda','Cobrar o que ele mesmo não faz','Mudar de ideia com um bom motivo'],r:2,e:'A incoerência apaga qualquer discurso.'}],f:'Bass e Avolio, liderança transformacional: motivação inspiradora e influência idealizada'},
{t:'O que motiva as pessoas',m:'Combustível certo',c:[
['Três necessidades','A <b>Teoria da Autodeterminação</b> mostra três necessidades: <b>autonomia</b> (ter escolha), <b>competência</b> (sentir que evolui) e <b>vínculo</b> (sentir que faz parte).','Escolher a ordem das tarefas é autonomia. Aprender um ponto novo é competência. Ser recebido pelo nome é vínculo.'],
['Condições justas vêm antes','Salário correto, respeito, segurança e ferramentas em ordem são a base. Sem isso, palavra de incentivo soa vazia.','Antes da palestra motivacional, conserte a cadeira quebrada.'],
['Cada pessoa é uma','O que anima um pode não animar outro. Pergunte em vez de adivinhar.','“O que mais te dá satisfação aqui? E o que mais te cansa?”']],
a:[{k:'c',q:'Que necessidade esta atitude atende?',g:['Autonomia','Competência','Vínculo'],i:[['Deixar a pessoa escolher como organizar a bancada',0],['Ensinar uma técnica nova',1],['Apresentar o novato para todos',2],['Pedir a opinião dela antes de decidir',0],['Mostrar o quanto ela evoluiu',1]],e:'As três juntas sustentam a motivação por mais tempo.'},
{k:'d',q:'<b>Caso fictício.</b> Sérgio, sempre animado, anda quieto e distante.',o:[['Pergunto em particular como ele está e o que mudou no trabalho.',1,'Ele contou que se sentia parado na função. Vocês combinaram um novo aprendizado.'],['Digo na reunião que falta energia para alguns.',0,'Sérgio entendeu o recado e se fechou mais.'],['Espero passar.',0,'Um mês depois, ele pediu demissão.']]}],f:'Deci e Ryan, Teoria da Autodeterminação; Herzberg, fatores de higiene e motivação'},
{t:'Reconhecer e valorizar',m:'Farol da equipe',c:[
['Reconhecimento específico','Diga <b>o que</b> a pessoa fez e <b>qual foi o efeito</b>. Faça perto do fato.','“Você percebeu o defeito antes do envio e evitou uma troca. Obrigado.”'],
['Seja justo','Reconheça quem aparece e quem trabalha nos bastidores. Elogiar sempre os mesmos cria grupos.','O vendedor bateu a meta, e o estoquista deixou tudo à mão.'],
['Valorizar é incluir','Peça opinião, conte o que foi feito com a ideia e dê o crédito a quem sugeriu.','“A nova ordem das araras foi ideia do Tiago.”']],
a:[{k:'c',q:'Este reconhecimento é específico?',g:['Específico','Vago'],i:[['“Parabéns, galera!”',1],['“Seu relatório mostrou onde perdíamos tempo.”',0],['“Você é fera.”',1],['“Você acalmou o cliente e ele levou a peça.”',0]],e:'O específico ensina o que vale a pena repetir.'},
{k:'o',q:'Ordene um bom reconhecimento.',i:['Notar o que a pessoa fez','Falar logo, perto do fato','Descrever a atitude','Contar o efeito que ela teve','Agradecer'],e:'Leva menos de um minuto e não custa nada.'}],f:'Boas práticas de reconhecimento e gestão de pessoas'}],
P:[['Inspirar é:',['Falar bonito','Dar sentido ao trabalho','Prometer prêmios','Nunca cobrar'],1,0],['O que a equipe mais observa no líder?',['O exemplo','O cargo','A roupa','O discurso'],0,0],['As três necessidades são autonomia, competência e:',['Salário','Competição','Vínculo','Descanso'],2,1],['Antes de motivar com palavras, é preciso:',['Fazer uma festa','Garantir condições justas de trabalho','Aumentar a meta','Trocar a equipe'],1,1],['O bom reconhecimento é:',['Anual e geral','Só para os melhores','Sempre em dinheiro','Específico e perto do fato'],3,2],['Quando uma ideia da equipe dá certo:',['Dê o crédito a quem sugeriu','Diga que foi sua','Não comente','Espere o fim do ano'],0,2]]};

CURSOS.transforma={ft:'palma',n:'Liderança transformacional',p:'lider',ic:'FaRocket',cor:'#cb4f36',d:'Criar um ambiente que inova e supera limites.',F:[
{t:'Trocar ou transformar',m:'Olhar de mudança',c:[
['Dois jeitos de liderar','Na liderança <b>transacional</b>, a troca é clara: combinado cumprido, recompensa. Na <b>transformacional</b>, a pessoa cresce e passa a querer fazer melhor. O bom líder usa as duas.','Meta com regra clara é transacional. Desenvolver alguém para assumir um projeto é transformacional.'],
['Os quatro pilares','<b>Exemplo</b> (influência idealizada), <b>sentido</b> (motivação inspiradora), <b>desafio</b> (estímulo intelectual) e <b>cuidado individual</b> (consideração individualizada).','Quatro perguntas: dou exemplo? Dou sentido? Faço pensar? Olho para cada um?'],
['Transformar não é forçar','Superar limites é crescer com apoio e recursos. Não é trabalhar além da conta nem viver sob pressão.','Desafio com prazo possível, treino e ajuda. Sem isso, é sobrecarga.']],
a:[{k:'p',q:'Ligue o pilar à atitude.',i:[['Exemplo','Cumprir o que combinou'],['Sentido','Mostrar por que o trabalho importa'],['Desafio','Perguntar: como faríamos diferente?'],['Cuidado individual','Conhecer o objetivo de cada um']],e:'Os quatro pilares se completam.'},
{k:'c',q:'Desafio saudável ou sobrecarga?',g:['Desafio','Sobrecarga'],i:[['Projeto novo com treino e apoio',0],['Dobrar a meta sem mudar nada',1],['Assumir uma reunião com a sua ajuda',0],['Pedir para trabalhar na folga',1]],e:'O apoio é o que separa um do outro.'}],f:'James MacGregor Burns (1978); Bernard Bass (1985), liderança transformacional'},
{t:'Questionar com respeito',m:'Mente inquieta',c:[
['Pergunte o porquê','“Sempre foi assim” não é motivo. Questione o processo, e não a pessoa. Algumas regras existem por segurança ou por lei, e essas não se pulam.','“Por que conferimos duas vezes? Ainda precisa?”'],
['Dê espaço para ideias','Ouça até o fim antes de avaliar. Uma ideia crua pode melhorar com a ajuda do grupo.','Troque “não vai dar certo” por “o que precisaria para dar certo?”.'],
['Erro que ensina','Um teste pequeno que falhou traz aprendizado. Descuido repetido ou risco à segurança é outra coisa e pede correção.','Testar uma nova vitrine por uma semana é aprendizado. Tirar a proteção da máquina é risco.']],
a:[{k:'c',q:'Abre ou fecha a porta para ideias?',g:['Abre','Fecha'],i:[['“O que precisaria para dar certo?”',0],['“Já tentamos isso uma vez.”',1],['“Vamos testar em uma arara só?”',0],['“Quem manda aqui sou eu.”',1],['“Me explica melhor.”',0]],e:'A frase do líder decide se a próxima ideia vai aparecer.'},
{k:'d',q:'Um colaborador propõe mudar a ordem de separação das peças.',o:[['“Aqui sempre foi assim.”',0,'Ele nunca mais sugeriu nada.'],['“Muda tudo hoje mesmo!”',0,'Sem teste, o galpão virou confusão.'],['“Vamos testar com um lote pequeno e comparar o tempo?”',1,'O teste mostrou o que funcionava e o que ajustar. A equipe adotou a versão melhorada.']]}],f:'Bass e Avolio, estímulo intelectual; Edmondson, aprendizagem com erros'},
{t:'Conduzir a mudança',m:'Agente de transformação',c:[
['Comece pelo motivo','As pessoas aceitam melhor uma mudança quando entendem o motivo e o que muda para elas.','“Vamos mudar o turno de conferência porque os erros se concentram no fim do dia.”'],
['Resistência é informação','Quem resiste pode ter visto um risco que você não viu, ou pode estar com medo de não dar conta. Pergunte.','“O que te preocupa nessa mudança?”'],
['Vitórias pequenas','Divida a mudança em etapas, mostre o que já melhorou e mantenha o novo jeito até virar hábito.','“Na primeira semana, caíram os erros de etiqueta. Vamos para a etapa dois.”']],
a:[{k:'o',q:'Ordene a condução de uma mudança.',i:['Explicar o motivo','Ouvir dúvidas e preocupações','Testar em pequena escala','Mostrar os primeiros resultados','Transformar em rotina'],e:'Pular a escuta costuma custar caro lá na frente.'},
{k:'q',q:'Uma pessoa experiente resiste ao novo processo. O melhor é:',o:['Perguntar o que a preocupa e considerar a resposta','Afastar a pessoa do projeto','Ignorar até ela aceitar','Repetir a ordem mais alto'],r:0,e:'A experiência dela pode melhorar a mudança.'}],f:'John Kotter, Liderando Mudanças (1996)'}],
P:[['A liderança transformacional busca:',['Só trocar tarefa por prêmio','Desenvolver as pessoas para fazer melhor','Acabar com as regras','Aumentar a pressão'],1,0],['Os quatro pilares incluem exemplo, sentido, desafio e:',['Controle','Punição','Cuidado individual','Competição'],2,0],['“Sempre foi assim” é:',['Um convite para perguntar o porquê','Um bom motivo','Uma lei','Uma prova de qualidade'],0,1],['A melhor forma de avaliar uma ideia nova é:',['Mudar tudo de uma vez','Recusar por segurança','Votar sem conversar','Fazer um teste pequeno'],3,1],['A resistência de alguém deve ser:',['Punida','Ouvida como informação','Ignorada','Exposta na reunião'],1,2],['A mudança se firma quando:',['É anunciada','O líder cansa de cobrar','Vira rotina e mostra resultado','Todos ficam calados'],2,2]]};

CURSOS.auto={prog:'Gerentes de Loja',ft:'preto',n:'Autodesenvolvimento',p:'lider',ic:'FaRoute',cor:'#b99678',d:'Reconhecer lacunas, buscar mentoria e melhorar sempre.',F:[
{t:'Descobrir lacunas',m:'Espelho honesto',c:[
['Você conduz o seu crescimento','<b>Autodesenvolvimento</b> é assumir a direção do próprio aprendizado. A empresa apoia, mas o primeiro passo é seu.','Não esperar o próximo curso para melhorar a sua reunião de segunda.'],
['O que é uma lacuna','<b>Lacuna</b> (ou gap) é a distância entre o que você faz hoje e o que a função pede. Não é defeito. É direção.','A função pede dar feedback toda semana. Hoje você dá uma vez por semestre.'],
['Olhe por mais de um lado','A visão que temos de nós é incompleta. Junte a sua autoavaliação, o feedback de outras pessoas e os resultados.','Você se acha claro. Três pessoas pediram para repetir o combinado.']],
a:[{k:'p',q:'Ligue a fonte ao que ela mostra.',i:[['Autoavaliação','Como eu me vejo'],['Feedback','Como os outros me percebem'],['Resultados','O que está funcionando'],['Descrição do cargo','O que a função pede']],e:'Quanto mais fontes, mais honesto fica o espelho.'},
{k:'c',q:'Lacuna clara ou vaga?',g:['Clara','Vaga'],i:[['“Não sei delegar sem refazer a tarefa depois”',0],['“Preciso ser melhor”',1],['“Tenho dificuldade de ler o relatório de vendas”',0],['“Falta alguma coisa em mim”',1]],e:'Lacuna clara já aponta o que treinar.'}],f:'Joseph Luft e Harry Ingham, Janela de Johari'},
{t:'Aprender com pessoas',m:'Bom aprendiz',c:[
['O que faz um mentor','O <b>mentor</b> tem mais experiência e ajuda você a pensar, conta o que viveu e abre caminhos. Ele não decide por você.','Um gerente de outra loja que já passou pelo que você está vivendo.'],
['Como pedir mentoria','Diga por que escolheu a pessoa, qual é o tema e quanto tempo pede. Convite claro é fácil de aceitar.','“Admiro como você conduz reuniões. Posso conversar com você 30 minutos por mês, por três meses, sobre isso?”'],
['Receber feedback bem','Ouça até o fim, pergunte por um exemplo, agradeça e escolha o que vai fazer. Explicar-se demais fecha a porta.','“Obrigado. Você lembra de uma situação em que isso aconteceu?”']],
a:[{k:'o',q:'Ordene o pedido de mentoria.',i:['Escolher o tema que quer desenvolver','Pensar em quem tem essa experiência','Fazer um convite claro, com tempo definido','Levar perguntas para a conversa','Aplicar e contar o resultado'],e:'O mentor se anima quando vê que a conversa virou prática.'},
{k:'d',q:'Você ouve: “Nas reuniões, você corta as pessoas”.',o:[['“Corto porque elas enrolam.”',0,'A pessoa se arrependeu de ter falado.'],['“Obrigado por me dizer. Você lembra de um exemplo?”',1,'Com o exemplo, você percebeu o momento exato em que isso acontece.'],['“Então não falo mais nada.”',0,'A reunião seguinte ficou travada, e nada mudou.']]}],f:'Boas práticas de mentoria e feedback'},
{t:'Melhorar sempre',m:'Em movimento',c:[
['Ainda não sei','Trocar “não sei fazer” por “<b>ainda</b> não sei fazer” muda a postura. Habilidade se desenvolve com prática, estratégia e ajuda.','“Ainda não domino a planilha. Vou treinar com os dados desta semana.”'],
['Um hábito pequeno','Escolha um comportamento, um momento do dia e um tamanho possível. O pouco repetido vence o muito abandonado.','“Depois do café, anoto uma coisa que aprendi ontem.”'],
['Planejar, fazer, conferir, ajustar','O ciclo <b>PDCA</b> também serve para você: planeje, faça, confira o que mudou e ajuste.','Planejei ouvir mais. Testei em duas reuniões. Pedi retorno. Ajustei.']],
a:[{k:'c',q:'Ajuda a crescer ou trava?',g:['Ajuda','Trava'],i:[['“Ainda não sei, mas posso treinar”',0],['“Nasci assim, não mudo”',1],['“O que posso fazer diferente na próxima?”',0],['“Se errar, é melhor nem tentar”',1]],e:'O jeito de falar consigo abre ou fecha o caminho.'},
{k:'o',q:'Monte o ciclo de melhoria.',i:['Planejar o que vai mudar','Fazer em pequena escala','Conferir o resultado','Ajustar e recomeçar'],e:'Cada volta do ciclo deixa você um pouco melhor.'}],f:'Carol Dweck, Mindset (2006); ciclo PDCA, difundido por W. Edwards Deming'}],
P:[['Quem conduz o autodesenvolvimento?',['O RH','O chefe','A própria pessoa','O mentor'],2,0],['Lacuna é:',['A distância entre o que faço e o que a função pede','Um defeito sem solução','Uma punição','Uma vaga aberta'],0,0],['O papel do mentor é:',['Decidir por você','Ajudar você a pensar com a experiência dele','Avaliar o seu salário','Fazer a sua tarefa'],1,1],['Ao receber um feedback:',['Justifique-se','Devolva uma crítica','Mude de assunto','Ouça, peça um exemplo e agradeça'],3,1],['Um bom hábito começa:',['Grande e intenso','Pequeno e possível','Só em janeiro','Quando sobrar tempo'],1,2],['A letra C do PDCA, de “check”, é:',['Cobrar','Cancelar','Conferir','Copiar'],2,2]]};

const MAIS={
assedio:{c:[
['As várias faces do assédio moral','Ele pode vir <b>de cima para baixo</b> (chefe e equipe), <b>entre colegas</b> ou <b>de baixo para cima</b> (equipe contra o líder). Também pode ser <b>organizacional</b>, quando a própria forma de gestão humilha, como expor ranking de “piores” ou dar castigo por meta.','Apelido que ofende, tarefa inútil de propósito e gelo combinado pelo grupo não são brincadeira.'],
['O que evitar ao acolher','Algumas frases, mesmo ditas sem maldade, calam a pessoa. Evite pedir provas, minimizar, dar conselho apressado ou perguntar o que ela vestia ou fez.','Troque “tem certeza?” por “obrigado por confiar em mim. Como posso te ajudar agora?”.'],
['Como a apuração deve funcionar','A denúncia é recebida, registrada e apurada com <b>sigilo</b> e imparcialidade. As duas partes são ouvidas, em momentos separados. Se for confirmada, há medidas. A lei também pede ações de capacitação <b>no mínimo a cada 12 meses</b>, para todos os níveis.','Não se faz “reunião de acerto” colocando denunciante e denunciado frente a frente.']],
F:{t:'Casos do dia a dia',m:'Guardião do respeito',c:[
['Zona cinzenta','Na dúvida, faça três perguntas: a pessoa <b>quer</b> isso? Isso <b>humilha</b> ou constrange? Eu faria igual na frente de todos? Se algo incomodar, pare e respeite.','Elogio ao trabalho é diferente de comentário sobre o corpo.'],
['Consentimento é claro','Silêncio, sorriso sem graça e mudança de assunto não são “sim”. Quem tem cargo superior precisa de cuidado redobrado, porque o outro pode ter medo de dizer não.','Convite recusado não se repete. E nada muda no trabalho por causa da recusa.']],
a:[{k:'c',q:'Conversa saudável ou sinal de alerta?',g:['Saudável','Alerta'],i:[['“Seu acabamento ficou muito bom”',0],['Insistir em um convite já recusado',1],['Pedir a correção de uma peça, em particular',0],['Imitar o sotaque do colega para o grupo rir',1],['Deixar alguém sem tarefa para “aprender”',1]],e:'O que conta é o efeito na pessoa, e não a intenção de quem fez.'},
{k:'d',q:'<b>Caso fictício, parte 1.</b> No grupo de mensagens da equipe, alguém envia uma montagem ridicularizando Davi. Vários riem.',o:[['Saio do grupo e esqueço.',0,'A montagem circulou por dias. Davi começou a faltar.'],['Escrevo que isso não cabe ali, peço para apagar e procuro Davi em particular.',1,'O grupo parou. Davi contou que isso já vinha acontecendo.'],['Respondo com uma montagem de quem enviou.',0,'Agora são duas pessoas humilhadas.']]},
{k:'d',q:'<b>Parte 2.</b> Davi diz que acontece há meses, mas pede para você não contar a ninguém.',o:[['Prometo segredo total.',0,'Você ficou sem poder ajudar, e a situação continuou.'],['Conto para a equipe toda, para que o defendam.',0,'Davi se sentiu exposto e perdeu a confiança.'],['Explico que vou tratar com discrição, que a Ouvidoria e o RH existem para isso, e me ofereço para ir junto.',1,'Davi aceitou. O caso foi registrado e apurado com sigilo.']]}],f:'Lei 14.457/2022, art. 23; NR-1, item 1.4.1.1; Convenção 190 da OIT (referência internacional)'},
P:[['O assédio moral pode acontecer:',['Só do chefe para a equipe','Em qualquer direção, inclusive entre colegas','Só fora da empresa','Só por escrito'],1,0],['Ao acolher um relato, evite:',['Agradecer a confiança','Ouvir com calma','Pedir provas e duvidar','Explicar os canais'],2,1],['Uma apuração correta é:',['Pública','Feita com as partes frente a frente','Decidida pelo boato','Sigilosa e imparcial'],3,2],['Silêncio diante de um convite significa:',['Que não houve consentimento','Que a pessoa aceitou','Que pode insistir','Que é timidez'],0,3]],
G:['Respeito vale para todos, em qualquer lugar e também nas mensagens.','Ouça, acredite, não espalhe e indique a Ouvidoria e o RH.','Anote data, local, o que aconteceu e quem viu.','Perigo imediato: 190. Violência contra a mulher: 180.','Quem vê e se cala deixa a pessoa sozinha.']},
psico:{c:[
['Os principais fatores','O guia do Ministério do Trabalho cita exemplos como <b>excesso de demandas</b>, <b>assédio</b>, <b>falta de apoio</b>, <b>baixa autonomia</b>, falhas de comunicação e desequilíbrio entre esforço e recompensa.','Uma equipe pode ter pouco trabalho físico e, mesmo assim, alto risco psicossocial.'],
['Do sintoma à origem','Compare setores, horários e períodos. Se o problema se concentra em um lugar ou em uma época, a pista está na organização do trabalho.','Os erros aumentam sempre na última semana do mês? Olhe a carga daquela semana.'],
['A ordem das medidas','Primeiro, tente <b>eliminar</b> a causa. Se não der, <b>reduza</b>, reorganizando o trabalho. Por último, ofereça <b>apoio</b> à pessoa. E confira se funcionou.','Eliminar a tarefa duplicada vem antes de ensinar respiração.']],
F:{t:'Casos do dia a dia',m:'Líder que cuida',c:[
['A conversa de cuidado','Escolha um lugar reservado, fale do que você <b>observou no trabalho</b>, pergunte o que está dificultando, ouça e combine um passo. Não investigue a vida pessoal.','“Notei que você tem saído mais tarde. O que está pesando na rotina?”'],
['Cuide também da rotina','Pausas respeitadas, escala avisada com antecedência, prioridades claras e folga sem mensagem protegem mais do que uma ação isolada por ano.','Antes de escrever no domingo, pergunte: isso não pode esperar até segunda?']],
a:[{k:'c',q:'Ataca a causa ou só alivia?',g:['Causa','Alívio'],i:[['Redistribuir as tarefas do setor',0],['Oferecer uma palestra sobre estresse',1],['Avisar a escala com antecedência',0],['Dar um lanche especial no dia pesado',1],['Acabar com um relatório que ninguém lê',0]],e:'O alívio é bem-vindo, mas não substitui a mudança no trabalho.'},
{k:'d',q:'<b>Caso fictício, parte 1.</b> Na separação de pedidos, três pessoas pediram transferência em dois meses.',o:[['Concluo que essa geração não aguenta pressão.',0,'Mais duas pessoas saíram, e nada foi aprendido.'],['Converso com cada um e comparo volume, horário e apoio com os outros setores.',1,'Apareceu um padrão: pedidos urgentes chegavam sempre no fim do dia.'],['Faço uma festa para animar.',0,'A festa foi boa. Na segunda, tudo continuava igual.']]},
{k:'d',q:'<b>Parte 2.</b> A causa é o pedido urgente no fim do dia. E agora?',o:[['Combino um horário limite para pedidos, registro a ação com o RH e reviso em 30 dias.',1,'As saídas tarde diminuíram, e os pedidos de transferência pararam.'],['Peço para aguentarem até o mês que vem.',0,'O mês que vem virou rotina.'],['Contrato um massagista.',0,'Todos gostaram, mas os pedidos continuaram chegando às 17h50.']]}],f:'Ministério do Trabalho e Emprego, Guia de Fatores de Riscos Psicossociais e Manual do GRO da NR-1; NR-1, item 1.5'},
P:[['Baixa autonomia e falta de apoio são:',['Frescura','Exemplos de fatores psicossociais','Benefícios','Assunto só do médico'],1,0],['Se o problema aparece sempre no mesmo setor, a pista está:',['Na organização do trabalho','Na sorte','Na idade das pessoas','No clima do dia'],0,1],['A primeira tentativa deve ser:',['Dar uma palestra','Trocar a pessoa','Eliminar a causa','Esperar'],2,2],['Na conversa de cuidado, comece por:',['Vida pessoal','Diagnóstico','Remédios','O que você observou no trabalho'],3,3]],
G:['Olhe para o trabalho antes de olhar para a pessoa.','Pergunte: a demanda cabe na jornada? Há apoio e clareza?','Elimine ou reduza a causa. Depois ofereça apoio.','Registre com o RH o que não está na sua mão.','Se houver risco à vida: não deixe só, SAMU 192 e CVV 188.']},
coleta:{c:[
['Para onde vai depois','O reciclável bem separado segue para triagem, é prensado e volta à indústria como matéria-prima. Muitas vezes, quem faz esse trabalho são <b>catadores e cooperativas</b>. Material sujo prejudica a renda e a saúde dessas pessoas.','Caco de vidro solto no saco pode cortar a mão de um catador.'],
['Os enganos mais comuns','Vão no rejeito: papel engordurado, guardanapo usado, papel higiênico, etiqueta adesiva, espuma e louça quebrada. Na dúvida, pergunte antes de jogar.','A tampa limpa da caixa de pizza pode ir para o papel. O fundo com gordura, não.'],
['Tecido merece caminho próprio','Retalho não vai na lixeira de papel nem na de plástico. Separe por tipo e tamanho e deixe seco, para que possa ser usado de novo.','Uma caixa para “dá para criar” e outra para “muito pequeno” já ajuda a triagem.']],
F:{t:'Casos do dia a dia',m:'Mestre da separação',c:[
['Posto de coleta que funciona','Três coisas ajudam: lixeiras <b>juntas</b>, placa com <b>desenho</b> do que vai em cada uma e retirada <b>frequente</b>. Lixeira sozinha vira lixeira de tudo.','Coloque a foto dos itens que mais aparecem ali: cabide, plástico de embalagem, copo.'],
['Meça para melhorar','Escolha um dia da semana e observe por cinco minutos: o que está no lugar errado? Mostre o resultado à equipe e ajuste a placa.','“Na semana passada, achamos copos no papel. Mudamos a placa e melhorou.”']],
a:[{k:'c',q:'Desafio do ateliê: para onde vai?',g:['Reciclável','Reaproveitar','Rejeito'],i:[['Caixa de papelão seca',0],['Retalho grande e limpo',1],['Guardanapo usado',2],['Garrafa plástica vazia',0],['Botões que sobraram',1],['Etiqueta adesiva usada',2]],e:'No ateliê, a pergunta “dá para usar de novo?” vem antes da lixeira.'},
{k:'d',q:'<b>Situação.</b> Chove, e as caixas de papelão estão na porta esperando a coleta.',o:[['Deixo, já é lixo mesmo.',0,'O papelão molhou e perdeu o valor para a reciclagem.'],['Levo para um lugar coberto e seco, sem bloquear a passagem.',1,'O material foi aproveitado, e ninguém tropeçou.'],['Empilho na frente do extintor.',0,'O material ficou seco, mas o extintor ficou bloqueado. Isso é risco grave.']]},
{k:'o',q:'Ordene a melhoria do posto de coleta.',i:['Observar o que vai para o lugar errado','Conversar com quem usa a lixeira','Ajustar a placa ou a posição','Conferir de novo na semana seguinte'],e:'Observe antes de culpar. Muitas vezes, o problema é a placa.'}],f:'Lei 12.305/2010 (Política Nacional de Resíduos Sólidos); Resolução CONAMA 275/2001'},
P:[['Guardanapo usado vai para:',['Papel','Rejeito','Plástico','Vidro'],1,1],['Material sujo na reciclagem:',['Não faz diferença','Aumenta o valor','Prejudica quem trabalha na triagem','Seca sozinho'],2,0],['Um bom posto de coleta tem:',['Lixeiras juntas e placa com desenho','Uma lixeira só','Lixeiras escondidas','Placa só com texto longo'],0,3],['Papelão molhado:',['Vale mais','Vai no vidro','É perigoso','Perde valor para a reciclagem'],3,3]],
G:['Antes de jogar: dá para usar de novo?','Reciclável vai limpo e seco.','Papel engordurado e guardanapo usado são rejeito.','Vidro quebrado: embrulhe bem e identifique.','Nunca bloqueie corredor, porta ou extintor.']},
circular:{c:[
['O projeto decide quase tudo','Escolhas do começo definem o fim da peça: tecido resistente, costura que se conserta e poucas misturas facilitam reparo e reúso. Isso se chama <b>design para a circularidade</b>.','Botão preso com firmeza e botão reserva evitam o descarte de uma camisa.'],
['Rastrear dá valor','Anotar a origem do material, quem transformou e quando permite contar uma história <b>verdadeira</b> e repetir o que deu certo.','Etiqueta interna: “tecido de uniforme, transformado no ateliê em março”.'],
['Cuidar faz durar','Lavar só quando precisa, com água fria e do avesso, secar à sombra e consertar cedo prolongam a vida da maioria das roupas. Siga sempre a etiqueta.','Um furo pequeno costurado hoje evita um rasgo amanhã.']],
F:{t:'Casos do dia a dia',m:'Embaixador circular',c:[
['Contar a peça em 30 segundos','Use três partes: <b>de onde veio</b>, <b>o que virou</b> e <b>por que é especial</b>. Termine convidando a pessoa a tocar ou provar.','“Era uma calça jeans. Virou esta bolsa. Como o recorte segue o tecido, não existe outra igual.”'],
['Quando o cliente questiona','Perguntas como “é roupa usada?” ou “por que custa isso?” pedem calma e fatos. Explique a triagem, a higienização feita e o trabalho manual, sem inventar.','“A peça foi criada a partir de tecido reaproveitado. Quer ver como o acabamento foi feito por dentro?”']],
a:[{k:'p',q:'Ligue a escolha ao resultado.',i:[['Tecido resistente','A peça dura mais'],['Registro da origem','História verdadeira'],['Conserto cedo','Dano não aumenta'],['Boa triagem','Menos retrabalho no ateliê']],e:'Circularidade é uma soma de pequenas decisões.'},
{k:'d',q:'<b>Situação.</b> O cliente pergunta: “Se é de retalho, por que não é mais barato?”.',o:[['“Porque sim, é a marca.”',0,'Ele devolveu a peça e saiu.'],['“Porque salva o planeta.”',0,'Ele achou exagerado e desconfiou.'],['“O material é reaproveitado, mas cada peça é cortada e montada de forma única, com muito trabalho manual. Posso te mostrar?”',1,'Ele olhou o avesso, entendeu o trabalho e provou.']]},
{k:'c',q:'Esta fala é um fato que se pode provar?',g:['Fato','Sem prova'],i:[['“Esta peça foi feita com retalhos do nosso ateliê” (com registro)',0],['“A roupa mais sustentável do Brasil”',1],['“Zero impacto”',1],['“O forro veio de sobras de camisaria” (com registro)',0]],e:'Fato com registro convence mais que adjetivo.'}],f:'Fundação Ellen MacArthur, economia circular; Código de Defesa do Consumidor, arts. 31 e 37'},
P:[['Design para a circularidade pensa:',['Só na cor','No reparo e no reúso desde o começo','Só no preço','Na embalagem'],1,0],['Registrar a origem do material permite:',['Contar uma história verdadeira','Vender sem etiqueta','Evitar a triagem','Aumentar o estoque'],0,1],['Para a roupa durar, em geral:',['Lave sempre com água quente','Guarde úmida','Conserte cedo e siga a etiqueta','Evite usar'],2,2],['A história da peça deve ter:',['Muitos adjetivos','Promessas','Segredo','Origem, transformação e o que a torna especial'],3,3]],
G:['Circular é manter o material em uso pelo maior tempo possível.','Upcycling transforma em algo de maior valor.','Conte só o que tem registro ou certeza.','Origem, transformação, valor: a história em 30 segundos.','Oriente o cliente a cuidar e consertar.']},
cnv:{c:[
['Sentimento ou acusação disfarçada?','“Sinto que você não liga” é uma <b>acusação</b>. Sentimento é uma palavra que fala de você: preocupado, frustrado, aliviado, inseguro.','Troque “me sinto enganado” por “fiquei decepcionado e inseguro”.'],
['Por trás de toda queixa há uma necessidade','Respeito, clareza, descanso, apoio, reconhecimento, segurança. Quando você descobre a necessidade, aparecem várias soluções. Quando fica na culpa, só aparece briga.','“Ele sempre atrasa” pode esconder: “preciso de previsibilidade para organizar a equipe”.'],
['CNV não é falar manso','É possível ser firme e respeitoso. CNV não é concordar com tudo nem evitar conflito. É dizer a verdade sem atacar.','“Não aceito gritos. Quero resolver com você, e podemos retomar em dez minutos.”']],
F:{t:'Casos do dia a dia',m:'Tradutor de conflitos',c:[
['Traduza a frase dura','Quando ouvir um ataque, procure o que a pessoa sente e precisa. Você não precisa aceitar o tom para entender o recado.','“Você só me cobra!” pode querer dizer: “preciso que vejam o que faço certo”.'],
['Roteiro de quatro linhas','Escreva antes de falar: <b>Quando</b> aconteceu… <b>eu me senti</b>… <b>porque preciso de</b>… <b>você pode</b>…?','“Quando a peça chegou sem etiqueta, fiquei preocupado, porque preciso cumprir o prazo. Você pode conferir antes de enviar?”']],
a:[{k:'c',q:'Sentimento de verdade ou acusação?',g:['Sentimento','Acusação'],i:[['Preocupado',0],['Traído por você',1],['Aliviado',0],['Ignorado de propósito',1],['Cansado',0]],e:'Se a palavra aponta um culpado, ela é uma interpretação.'},
{k:'p',q:'Traduza a frase na necessidade provável.',i:[['“Ninguém me avisa nada!”','Clareza'],['“Só eu trabalho aqui!”','Apoio'],['“Nunca elogiam!”','Reconhecimento'],['“Não paro um minuto!”','Descanso']],e:'É uma hipótese. Confirme com a pessoa.'},
{k:'d',q:'<b>Caso fictício.</b> Igor e Renato discutem porque a bancada amanhece bagunçada.',o:[['“Vocês parecem crianças.”',0,'Os dois se calaram, e a bagunça continuou.'],['“Renato, arrume você, que é mais calmo.”',0,'Renato arrumou, mas ficou ressentido.'],['Peço que cada um diga o que observa e o que precisa, e combinamos os dez minutos finais do turno.',1,'Igor precisava de ferramentas à mão. Renato, de tempo para terminar. O combinado atendeu aos dois.']]}],f:'Marshall Rosenberg, Comunicação Não Violenta'},
P:[['“Sinto que você não liga” é:',['Um sentimento','Um pedido','Uma acusação disfarçada','Uma observação'],2,0],['Descobrir a necessidade ajuda a:',['Encontrar várias soluções','Achar um culpado','Encerrar a conversa','Ganhar a discussão'],0,1],['CNV é:',['Concordar com tudo','Ser firme com respeito','Falar baixo','Evitar conflito'],1,2],['“Ninguém me avisa nada!” pode revelar necessidade de:',['Descanso','Competição','Silêncio','Clareza'],3,3]],
G:['Observação, sentimento, necessidade e pedido.','Descreva o que uma câmera filmaria.','Fale de você, sem apontar culpados.','Peça algo concreto e possível.','Firmeza e respeito andam juntos.']},
pdi:{c:[
['Competência tem três partes','<b>Conhecimento</b> (saber), <b>habilidade</b> (saber fazer) e <b>atitude</b> (querer fazer). Descubra qual parte falta, para não oferecer curso a quem precisa de prática.','Quem conhece a técnica de feedback, mas evita a conversa, precisa de treino e coragem, e não de outra apostila.'],
['Do foco ao passo','Quebre a meta em ações de até duas semanas. O primeiro passo deve ser tão pequeno que dê para começar já.','Meta: conduzir reuniões. Passo 1: observar uma reunião e anotar como começa e termina.'],
['Quando o plano emperra','Descubra o motivo: faltou <b>tempo</b>, <b>recurso</b>, <b>clareza</b> ou <b>sentido</b>? Cada um pede uma saída diferente.','Sem tempo: reserve uma hora na escala. Sem sentido: reveja o objetivo com a pessoa.']],
F:{t:'Oficina de PDI',m:'Arquiteto de carreiras',c:[
['Um PDI completo','<b>Foco:</b> delegar melhor. <b>Meta:</b> até 30 de abril, passar três tarefas à equipe. <b>Ações:</b> listar tarefas, treinar duas pessoas, revisar toda sexta. <b>Evidência:</b> tarefas feitas sem retrabalho. <b>Apoio:</b> conversa mensal com o gestor.','Cabe em meia página. Se precisar de dez, ninguém vai usar.'],
['A conversa que abre o plano','Comece pelo que a pessoa quer: “o que você gostaria de fazer daqui a um ano que não faz hoje?”. Depois, ligue isso ao que a área precisa.','Vontade da pessoa e necessidade da área: o bom PDI mora no encontro das duas.']],
a:[{k:'p',q:'Ligue o trecho à parte do PDI.',i:[['Melhorar a leitura de indicadores','Foco'],['Apresentar o relatório até 15 de maio','Meta'],['Estudar uma hora por semana com o gestor','Ação'],['Relatório apresentado sem ajuda','Evidência']],e:'Com as quatro partes, qualquer pessoa entende o plano.'},
{k:'c',q:'O que falta para esta pessoa?',g:['Conhecimento','Habilidade','Atitude'],i:[['Não sabe o que é ticket médio',0],['Sabe a técnica, mas ainda erra na prática',1],['Sabe e consegue, mas evita fazer',2],['Nunca viu o sistema novo',0]],e:'Cada falta pede uma ação diferente: estudo, treino ou conversa.'},
{k:'d',q:'<b>Caso fictício.</b> Tiago quer ser líder, mas a sua área precisa que ele domine o estoque.',o:[['Digo que liderança fica para depois.',0,'Tiago perdeu o interesse nos dois assuntos.'],['Proponho que ele organize o inventário e coordene duas pessoas nessa tarefa.',1,'Ele aprendeu o estoque e praticou liderança ao mesmo tempo.'],['Monto um PDI só de liderança.',0,'Ele se animou, mas o estoque parou.']]}],f:'Modelo CHA (conhecimento, habilidade e atitude); boas práticas de gestão de desenvolvimento'},
P:[['Quem sabe a técnica, mas evita usar, precisa trabalhar:',['Conhecimento','Atitude','Currículo','Salário'],1,0],['O primeiro passo do plano deve ser:',['Enorme','Secreto','Pequeno e imediato','Só no próximo ano'],2,1],['O plano parou por falta de sentido. A saída é:',['Rever o objetivo com a pessoa','Cobrar mais','Dar outro curso','Encerrar o PDI'],0,2],['O bom PDI une:',['Duas chefias','Vários cursos','Muitas metas','O que a pessoa quer e o que a área precisa'],3,3]],
G:['Onde estou, aonde quero chegar, o que vou fazer.','Um ou dois focos por vez.','Meta com prazo e evidência.','Prática, pessoas e estudo.','Conversa curta todo mês.']},
vendas:{c:[
['Leia os sinais','Quem anda devagar e toca nas peças quer explorar. Quem procura com pressa quer ajuda rápida. Quem olha em volta está pedindo atendimento. Ajuste o ritmo ao cliente, e não ao seu.','Fone no ouvido e passo lento: cumprimente e deixe à vontade.'],
['O provador decide muitas vendas','Leve o tamanho certo e um ao lado, combine como a pessoa pode te chamar e, se ela pedir opinião, seja <b>honesto e gentil</b>. Fale da peça, nunca do corpo.','“Este corte ficou curto na manga. Tenho outro modelo mais solto, quer ver?”'],
['Depois da venda','Explique o cuidado com a peça e a política de troca, agradeça pelo nome e convide a voltar. O contato por mensagem só vale <b>com autorização</b>.','“Posso te avisar quando chegar algo nesse estilo? Só se você quiser.”']],
F:{t:'Um dia na loja',m:'Mestre do atendimento',c:[
['Loja cheia','Cumprimente todos com o olhar, avise quem espera e não abandone quem está sendo atendido. Dizer “já te atendo” acalma mais do que fingir que não viu.','“Oi! Vou finalizar aqui e já falo com você.”'],
['Atendimento acessível','Fale <b>com a pessoa</b>, e não com o acompanhante. Pergunte se e como ela quer ajuda, e só então ajude. Mantenha o corredor e o provador livres.','“Posso ajudar? Como fica melhor para você?”']],
a:[{k:'p',q:'Ligue o sinal ao melhor atendimento.',i:[['Olha em volta procurando alguém','Aproximar-se na hora'],['Anda devagar, tocando nas peças','Cumprimentar e dar espaço'],['Entra com pressa e pede um item','Ir direto ao ponto'],['Volta à mesma peça várias vezes','Oferecer para provar']],e:'Sinal é pista. Confirme com uma pergunta simples.'},
{k:'d',q:'<b>Situação, parte 1.</b> A cliente sai do provador e pergunta: “Ficou bom?”. Você acha que não.',o:[['“Ficou lindo!”',0,'Ela levou, não usou e voltou para trocar, chateada.'],['“Não combina com o seu corpo.”',0,'Ela foi embora magoada.'],['“O que você achou do caimento no ombro? Tenho um modelo que solta mais aqui.”',1,'Ela provou o outro e gostou mais.']]},
{k:'d',q:'<b>Parte 2.</b> Ela gostou, mas diz: “Vou pensar”.',o:[['“A promoção acaba hoje!” (e não acaba)',0,'Ela descobriu depois e perdeu a confiança na loja.'],['“Claro. Ficou alguma dúvida que eu possa tirar? Esta peça é única, mas fique à vontade.”',1,'Ela perguntou da lavagem, ouviu a explicação e decidiu levar.'],['Viro as costas.',0,'Ela não voltou.']]}],f:'Código de Defesa do Consumidor (Lei 8.078/1990); Lei Brasileira de Inclusão (Lei 13.146/2015); LGPD (Lei 13.709/2018)'},
P:[['No provador, a opinião deve ser:',['Sempre “ficou lindo”','Honesta, gentil e sobre a peça','Sobre o corpo','Evitada sempre'],1,1],['Mensagem para o cliente depois da compra:',['Só com autorização','Todos os dias','Nunca','Sem avisar'],0,2],['Com a loja cheia:',['Finja que não viu','Largue quem está atendendo','Avise quem espera que já vai atender','Feche a porta'],2,3],['Ao atender uma pessoa com deficiência:',['Fale com o acompanhante','Ajude sem perguntar','Evite contato','Fale com ela e pergunte como quer ajuda'],3,3]],
G:['Cumprimente, dê espaço e observe os sinais.','Pergunte antes de oferecer.','Fale da peça, nunca do corpo.','Objeção é dúvida: acolha e explique.','Verdade sempre: sobre preço, prazo e peça.']}
};
Object.assign(MAIS,{
indicadores:{c:[
['A conta que junta tudo','Venda = <b>fluxo × conversão × ticket médio</b>. Assim, você descobre em qual alavanca mexer.','200 pessoas × 20% × R$ 150 = R$ 6.000. Se a conversão for a 25%, a venda vai a R$ 7.500, com o mesmo fluxo.'],
['Compare do jeito certo','Compare com o <b>mesmo período</b> e o mesmo tipo de dia. Sábado com sábado, dezembro com dezembro. E desconfie de número muito pequeno.','2 faltas em um time de 4 pessoas parecem muito, mas podem ser uma única gripe.'],
['Meta que ajuda','Boa meta é clara, possível e combinada, e a equipe sabe <b>como</b> influenciar o resultado. Meta impossível leva à pressão e à maquiagem de números.','“Subir a conversão de 18% para 21% em maio, oferecendo provador a todos.”']],
F:{t:'Análise completa',m:'Analista de resultados',c:[
['Leia o conjunto','Um indicador sozinho engana. Ticket alto com conversão baixa pode significar que só quem já queria comprar está comprando.','Antes de comemorar ou cobrar, olhe pelo menos três números juntos.'],
['Reunião de números em 15 minutos','Três partes: <b>o que o número mostra</b>, <b>por que aconteceu</b> e <b>o que vamos testar</b>. Termine com nome e data.','“Conversão caiu para 15%. No sábado faltou gente no provador. Teste: uma pessoa fixa ali, por duas semanas.”']],
a:[{k:'q',q:'Fluxo de 300 pessoas, conversão de 20% e ticket de R$ 100. Qual é a venda?',o:['R$ 3.000','R$ 6.000','R$ 30.000','R$ 600'],r:1,e:'300 × 20% = 60 vendas. 60 × R$ 100 = R$ 6.000.'},
{k:'q',q:'Loja A: 100 pessoas e 25 vendas. Loja B: 200 pessoas e 40 vendas. Qual converte melhor?',o:['A loja B, que vendeu mais','As duas são iguais','A loja A, com 25%','Não dá para saber'],r:2,e:'A: 25 ÷ 100 = 25%. B: 40 ÷ 200 = 20%. A loja B vende mais, mas aproveita menos o fluxo.'},
{k:'d',q:'<b>Situação.</b> O fluxo ficou igual, o ticket subiu e a conversão caiu.',o:[['Comemoro o ticket e encerro o assunto.',0,'No mês seguinte, a venda total caiu.'],['Observo a loja, pergunto à equipe por que as pessoas saem sem comprar e testo uma ação.',1,'Faltavam tamanhos médios. Com a reposição, a conversão voltou.'],['Cobro que todos vendam mais.',0,'A equipe ficou tensa, e a causa continuou escondida.']]}],f:'Boas práticas de gestão de varejo; fórmulas usuais de indicadores comerciais e de RH'},
P:[['Venda é igual a:',['Fluxo × conversão × ticket médio','Ticket + faltas','Fluxo ÷ ticket','Conversão × faltas'],0,0],['A melhor comparação para um sábado de maio é:',['Uma terça de maio','O Natal','Outro sábado parecido','A média do ano'],2,1],['Meta impossível costuma gerar:',['Mais qualidade','Pressão e números maquiados','Mais clientes','Equipe unida'],1,2],['Fluxo de 50 pessoas e 10 vendas dá conversão de:',['10%','50%','5%','20%'],3,3]],
G:['Conversão = vendas ÷ fluxo × 100.','Ticket médio = faturamento ÷ vendas.','Venda = fluxo × conversão × ticket.','Compare períodos iguais e olhe três números juntos.','Número mostra onde olhar. A conversa mostra por quê.']},
avaliacao:{c:[
['Escreva comportamentos','Troque o adjetivo pelo que a pessoa <b>fez</b>. “Proativo” diz pouco. “Avisou da falta de material dois dias antes” diz tudo.','Diário do gestor: data, fato e efeito. Duas linhas por semana bastam.'],
['Teste da troca','Antes de fechar a nota, pergunte: se fosse outra pessoa com os <b>mesmos fatos</b>, eu daria a mesma nota? Se a resposta for não, há um viés.','Vale para amizade, gênero, idade, raça, sotaque e aparência.'],
['Diga o difícil com clareza','Rodeio confunde. Diga o fato, o efeito e o que se espera. Depois, faça silêncio e ouça.','“Houve quatro atrasos em maio, e a abertura da loja foi afetada. Preciso de pontualidade. O que está acontecendo?”']],
F:{t:'Avaliação na prática',m:'Avaliador justo',c:[
['Sem surpresas','A avaliação resume o que já foi conversado no ano. Se a pessoa se espanta com a nota, faltou feedback antes.','Uma conversa por mês evita uma conversa dura em dezembro.'],
['Quando o desempenho é baixo','Verifique antes: a pessoa <b>sabia</b> o que era esperado? Tinha <b>condições</b>? Recebeu <b>treino</b>? Só depois combine um plano com prazo e apoio.','Cobrar resultado de quem nunca foi treinado é avaliar a falha da gestão.']],
a:[{k:'c',q:'Pode entrar na avaliação?',g:['Pode','Não pode'],i:[['Entregou os relatórios no prazo',0],['Ficou afastado por licença médica',1],['Refez o treinamento e reduziu erros',0],['Está grávida',1],['Não participa do happy hour',1]],e:'Só entra o que tem relação com o trabalho combinado.'},
{k:'d',q:'<b>Caso fictício, parte 1.</b> Otávio teve um ano excelente e errou feio em novembro. A avaliação é em dezembro.',o:[['Dou nota baixa, porque o erro foi grave.',0,'Isso é viés de recência. Otávio se sentiu injustiçado.'],['Releio os registros do ano e avalio o período inteiro, incluindo o erro.',1,'A nota refletiu o ano, e o erro virou um ponto de aprendizado.'],['Ignoro o erro para não desanimar.',0,'Ele percebeu, e a conversa perdeu a credibilidade.']]},
{k:'d',q:'<b>Parte 2.</b> Otávio pergunta: “O Caio recebeu nota maior que a minha?”.',o:[['Mostro a nota do Caio.',0,'Caio se sentiu exposto, e a disputa começou.'],['“Não falo da avaliação de colegas. Vamos olhar os seus fatos e o seu próximo passo.”',1,'A conversa voltou ao que importa.'],['“Você tem ciúme?”',0,'Otávio se fechou.']]}],f:'Boas práticas de avaliação de desempenho; CLT, art. 373-A, e Lei 9.029/1995 (não discriminação)'},
P:[['“Avisou da falta de material dois dias antes” é:',['Um adjetivo','Um viés','Um comportamento observável','Um boato'],2,0],['O teste da troca serve para:',['Encontrar vieses','Trocar pessoas de setor','Mudar a nota de todos','Comparar salários'],0,1],['Se a pessoa se surpreende com a nota:',['Ela é difícil','Faltou feedback durante o período','A nota está certa','É normal'],1,3],['Antes de avaliar um desempenho baixo, verifique:',['A idade da pessoa','A opinião dos colegas','A vida pessoal','Se havia clareza, condições e treino'],3,3]],
G:['Registre fatos ao longo do ano.','Avalie um critério por vez.','Faça o teste da troca contra vieses.','Licença, gravidez e vida pessoal ficam fora.','Feche com plano e data da próxima conversa.']},
inovacao:{c:[
['Três tamanhos de inovação','<b>Incremental:</b> melhora o que existe. <b>Adjacente:</b> leva o que você já sabe a um uso novo. <b>Radical:</b> cria algo inédito. No dia a dia, a incremental é a que mais aparece.','Mudar a ordem da bancada é incremental. Usar a mesma técnica em uma nova linha de acessórios é adjacente.'],
['Escolha qual ideia testar','Compare <b>impacto</b> e <b>esforço</b>. Comece pelas ideias de alto impacto e baixo esforço.','Etiquetar as caixas por cor: uma tarde de trabalho, ganho todos os dias.'],
['Os cinco porquês','Pergunte “por quê?” até chegar à causa. Cinco é uma referência, e não uma regra.','A peça atrasou. Por quê? Faltou zíper. Por quê? Ninguém viu o estoque baixo. Por quê? Não há aviso mínimo. Achou a causa.']],
F:{t:'Laboratório de ideias',m:'Inventor da Muda',c:[
['Roteiro do teste','Escreva uma frase: “Acreditamos que <b>[mudança]</b> vai causar <b>[resultado]</b>. Saberemos que deu certo se <b>[medida]</b> em <b>[prazo]</b>”.','“Acreditamos que separar retalhos por cor vai agilizar o corte. Saberemos se o tempo cair 10% em duas semanas.”'],
['Chuva de ideias que funciona','Primeiro, cada um escreve sozinho. Depois, todos leem, sem criticar. Só então o grupo escolhe. Assim, os mais quietos também participam.','Dez minutos: três para escrever, quatro para ler, três para votar.']],
a:[{k:'c',q:'Impacto e esforço: o que fazer com a ideia?',g:['Fazer já','Planejar','Deixar de lado'],i:[['Alto impacto e pouco esforço',0],['Alto impacto e muito esforço',1],['Baixo impacto e muito esforço',2],['Etiquetar caixas e achar tudo mais rápido',0]],e:'Ganhos rápidos dão confiança para os projetos maiores.'},
{k:'o',q:'Ordene os cinco porquês do atraso.',i:['A entrega atrasou','A peça ficou parada no acabamento','Faltou linha na cor certa','Ninguém percebeu o estoque baixo','Não existe aviso de estoque mínimo'],e:'A solução está no fim da lista: criar o aviso.'},
{k:'d',q:'<b>Situação.</b> O teste terminou: o tempo caiu, mas surgiram mais erros de cor.',o:[['Declaro sucesso, porque o tempo caiu.',0,'O retrabalho comeu todo o ganho.'],['Cancelo tudo.',0,'O time perdeu uma boa ideia e a vontade de sugerir.'],['Ajusto a etiqueta de cor e testo por mais uma semana.',1,'O segundo ciclo manteve a rapidez e acabou com os erros.']]}],f:'Ciclo PDCA; Taiichi Ohno, cinco porquês; matriz de impacto e esforço'},
P:[['No dia a dia, a inovação mais comum é:',['Radical','Incremental','Secreta','Cara'],1,0],['Comece pelas ideias de:',['Alto impacto e baixo esforço','Muito esforço','Baixo impacto','Maior custo'],0,1],['Os cinco porquês servem para:',['Achar um culpado','Ganhar tempo','Encontrar a causa','Fazer relatório'],2,2],['Uma boa hipótese de teste tem:',['Só uma opinião','Um orçamento alto','Um slogan','Mudança, resultado, medida e prazo'],3,3]],
G:['Comece pelo problema, com fatos.','Pergunte “por quê?” até achar a causa.','Alto impacto e baixo esforço primeiro.','Teste pequeno, com medida e prazo.','Deu certo? Vire padrão. Não deu? Registre o que aprendeu.']},
lentes:{c:[
['Um mesmo fato, três leituras','As trocas aumentaram. <b>Operacional:</b> atender bem cada troca. <b>Tático:</b> descobrir qual peça volta mais e agir com o ateliê. <b>Estratégico:</b> que padrão de qualidade queremos que a marca tenha?','Se só a primeira lente é usada, as trocas nunca diminuem.'],
['Armadilhas ao decidir','<b>Confirmação:</b> buscar só o que confirma a sua opinião. <b>Custo já gasto:</b> insistir porque já se investiu. <b>Ancoragem:</b> prender-se ao primeiro número ouvido.','Pergunte: “o que me faria mudar de ideia?”.'],
['Diga não para proteger o sim','Toda prioridade nova tira o lugar de outra. Ao aceitar uma demanda, combine o que sai ou o que atrasa.','“Consigo fazer hoje. Para isso, a contagem do estoque passa para amanhã. Pode ser?”']],
F:{t:'Sala de decisões',m:'Visão completa',c:[
['Agenda que pensa','Reserve um horário fixo por semana, mesmo que seja <b>meia hora</b>, para olhar causas e próximos passos. Sem reserva, a urgência sempre vence.','Sexta, 9h: o que se repetiu? O que vou evitar na próxima semana?'],
['Conte a decisão','Explique <b>o que</b> foi decidido, <b>por quê</b>, <b>o que muda</b> para cada um e <b>quando</b> será revisto. Quem entende o motivo colabora mais.','“Vamos repor a loja às 8h, porque às 10h atrapalha o cliente. Testamos até o dia 30.”']],
a:[{k:'p',q:'As faltas aumentaram. Ligue a lente à pergunta.',i:[['Operacional','Quem cobre o turno hoje?'],['Tático','O que causa as faltas neste setor?'],['Estratégico','Que ambiente de trabalho queremos ter?']],e:'As três perguntas são necessárias, cada uma no seu tempo.'},
{k:'c',q:'Que armadilha é esta?',g:['Confirmação','Custo já gasto','Ancoragem'],i:[['“Já investimos muito, vamos até o fim”',1],['Ler só as opiniões iguais à sua',0],['Prender-se ao primeiro preço citado',2],['Manter um projeto ruim por causa do tempo dedicado',1]],e:'Dar nome à armadilha já ajuda a sair dela.'},
{k:'d',q:'<b>Situação.</b> A diretoria pede um evento para sábado. A equipe já está no limite.',o:[['Aceito e peço hora extra a todos.',0,'O evento saiu, e a semana seguinte teve erros e faltas.'],['Digo que é impossível.',0,'A porta se fechou, e o assunto foi decidido sem você.'],['Mostro a carga atual, proponho um formato menor e pergunto qual demanda pode ser adiada.',1,'O evento foi menor, bem feito, e a entrega menos urgente mudou de data.']]}],f:'Daniel Kahneman, Rápido e Devagar (vieses); níveis clássicos de planejamento em administração'},
P:[['Descobrir qual peça mais volta e agir com o ateliê é olhar:',['Operacional','Tático','Estratégico','Pessoal'],1,0],['Insistir porque já se gastou muito é a armadilha do:',['Halo','Fluxo','Custo já gasto','Ticket'],2,1],['Ao aceitar uma demanda nova, combine:',['O que sai ou atrasa','Uma festa','Mais uma reunião','Nada'],0,2],['Comunicar uma decisão inclui:',['Só a ordem','O nome do culpado','Segredo','O quê, por quê, o que muda e quando revisar'],3,3]],
G:['Estratégico: por quê. Tático: como. Operacional: hoje.','Problema que volta pede causa, e não pressa.','Decisão difícil de desfazer pede calma.','No máximo três prioridades.','Meia hora por semana para pensar.']},
soft:{c:[
['Perguntas que abrem','Pergunta fechada recebe “sim” ou “não”. Pergunta aberta faz a pessoa contar. Use “como”, “o que” e “me conta”. Cuidado com o “por que você…”, que pode soar como cobrança.','“O que aconteceu?” abre mais que “por que você fez isso?”.'],
['Você contagia o ambiente','A emoção do líder se espalha. Entrar irritado muda o tom do turno inteiro. Não finja alegria: avise como está e cuide do modo de falar.','“Hoje estou preocupado com um prazo. Se eu parecer seco, não é com vocês.”'],
['Diferenças somam','Uma equipe com jeitos, idades e histórias diferentes enxerga mais. Para isso funcionar, todos precisam ter <b>vez de falar</b>.','Na reunião, pergunte primeiro a quem costuma ficar calado, sem forçar.']],
F:{t:'Casos do dia a dia',m:'Mestre das relações',c:[
['Pedir desculpas é competência','Uma boa desculpa tem três partes: <b>reconhecer</b> o que fez, <b>sem “mas”</b>, <b>entender o efeito</b> e dizer o que vai <b>mudar</b>.','“Interrompi você na reunião, e isso foi desrespeitoso. Da próxima vez, espero você terminar.”'],
['Conversa por mensagem','Texto não tem tom de voz. Assunto delicado pede conversa ao vivo. Antes de enviar, releia como se estivesse cansado e recebesse aquilo.','“Precisamos conversar.” assusta. “Pode falar 5 minutos às 15h sobre a escala?” informa.']],
a:[{k:'c',q:'Pergunta aberta ou fechada?',g:['Aberta','Fechada'],i:[['“Como foi o seu primeiro dia?”',0],['“Terminou?”',1],['“O que te ajudaria agora?”',0],['“Você gostou?”',1]],e:'As fechadas confirmam. As abertas revelam.'},
{k:'d',q:'<b>Caso fictício, parte 1.</b> Em um dia ruim, você respondeu mal a Nelson na frente de todos.',o:[['Finjo que nada aconteceu.',0,'O clima ficou pesado, e Nelson passou a evitar você.'],['“Desculpa, mas você me irritou.”',0,'O “mas” apagou a desculpa.'],['Peço desculpas a ele, sem “mas”, e digo à equipe que errei no tom.',1,'Nelson agradeceu. A equipe viu que errar e reparar é possível.']]},
{k:'d',q:'<b>Parte 2.</b> Na reunião, dois falam o tempo todo, e Nelson não diz nada.',o:[['Encerro logo, já que ninguém mais fala.',0,'Depois, Nelson contou que tinha visto o problema.'],['Faço uma rodada curta: um minuto para cada um.',1,'Nelson mostrou um detalhe que evitou um retrabalho.'],['Mando os dois se calarem.',0,'O silêncio virou de todos.']]}],f:'Daniel Goleman, inteligência emocional; Amy Edmondson, segurança psicológica; escuta ativa (Carl Rogers)'},
P:[['Qual é uma pergunta aberta?',['“Terminou?”','“O que te ajudaria agora?”','“É isso?”','“Gostou?”'],1,0],['O humor do líder:',['Não afeta ninguém','Só afeta em casa','Influencia toda a equipe','Deve ser sempre alegre'],2,1],['Uma boa desculpa não tem:',['“Mas”','Reconhecimento','Mudança','Respeito'],0,3],['Assunto delicado deve ser tratado:',['Por mensagem curta','No grupo','Por emoji','Em conversa ao vivo'],3,3]],
G:['Pare, olhe, ouça e repita o que entendeu.','Pausa antes da reação.','Pergunte com “como” e “o que”.','Desculpa sem “mas”.','Combine quem faz, o quê e até quando.']},
inspira:{c:[
['Valores viram atitudes','Valor na parede não inspira. Escolha um valor e pergunte: <b>o que eu faço esta semana que mostra isso?</b>','Valor: cuidado. Atitude: conferir se todos fizeram a pausa em um dia cheio.'],
['O que desmotiva','Injustiça, promessa quebrada, falta de retorno e microgerenciamento apagam a vontade mais rápido do que um elogio acende. Antes de motivar, <b>pare de desmotivar</b>.','Refazer sozinho o trabalho da equipe diz: “não confio em vocês”.'],
['Confiança se constrói em gestos','Cumpra o que promete, diga quando não sabe, proteja a equipe em público e corrija em particular.','“Prometi resposta hoje e ainda não tenho. Amanhã às 10h eu volto com ela.”']],
F:{t:'Casos do dia a dia',m:'Inspirador de verdade',c:[
['História curta que marca','Conte em um minuto: <b>como era</b>, <b>o que alguém fez</b> e <b>o que mudou</b>. Prefira histórias reais da equipe, com autorização.','“A primeira bolsa saiu torta. O Joel testou outro molde. Hoje é a que mais pedem.”'],
['Inspirar em dia difícil','Não prometa o que não controla. Diga a verdade, o que <b>já se sabe</b>, o que <b>não se sabe</b> e o que <b>vocês podem fazer agora</b>.','“O pedido foi cancelado. Ainda não sei o impacto. Hoje, vamos terminar o que está na bancada, e na quinta trago notícias.”']],
a:[{k:'c',q:'Acende ou apaga a motivação?',g:['Acende','Apaga'],i:[['Cumprir a folga prometida',0],['Refazer o trabalho do outro sem falar nada',1],['Perguntar a opinião e contar o que foi feito com ela',0],['Elogiar em particular e criticar em público',1],['Admitir que errou na escala',0]],e:'Parar de apagar já é meio caminho.'},
{k:'p',q:'Ligue o valor à atitude.',i:[['Respeito','Ouvir até o fim'],['Transparência','Dizer o que ainda não sabe'],['Justiça','Usar o mesmo critério para todos'],['Cuidado','Proteger a pausa em dia cheio']],e:'Valor é o que a equipe consegue ver.'},
{k:'d',q:'<b>Situação.</b> A meta não foi batida, e a equipe está abatida.',o:[['“Relaxem, está tudo ótimo!”',0,'Ninguém acreditou, e a sua palavra perdeu peso.'],['“Vocês me decepcionaram.”',0,'O abatimento virou medo.'],['“Não chegamos lá. Avançamos na conversão, e faltou reposição. O que faremos diferente?”',1,'Vieram três ideias, e a equipe saiu com um plano.']]}],f:'Kouzes e Posner, O Desafio da Liderança; Deci e Ryan, Teoria da Autodeterminação'},
P:[['Um valor inspira quando:',['Está na parede','Aparece em atitudes','É repetido em reunião','É bonito'],1,0],['Antes de motivar, é preciso:',['Parar de desmotivar','Fazer discurso','Dar brindes','Cobrar mais'],0,1],['Você prometeu uma resposta e não tem. O melhor é:',['Sumir','Inventar','Avisar e dar um novo prazo','Culpar alguém'],2,2],['Em um dia difícil, o líder deve:',['Prometer que tudo dará certo','Esconder o problema','Desabafar com todos','Dizer a verdade e o que fazer agora'],3,3]],
G:['Explique o porquê da tarefa.','Seja o exemplo antes da cobrança.','Autonomia, competência e vínculo.','Reconheça de forma específica e perto do fato.','Cumpra o que promete ou avise antes.']},
transforma:{c:[
['Qual estilo usar?','Rotina com risco pede <b>regra clara</b>. Pessoa nova pede <b>direção</b>. Pessoa experiente pede <b>autonomia</b>. O bom líder ajusta o estilo à situação.','Na prensa térmica, siga o procedimento. Na criação da vitrine, abra espaço.'],
['Pense junto, sem dar a resposta','Quando trouxerem um problema, pergunte antes de resolver: “o que você já tentou?”, “que opções vê?”, “qual você escolheria?”.','Quem encontra a resposta aprende. Quem recebe pronta volta amanhã com a mesma dúvida.'],
['As fases de quem muda','É comum passar por <b>surpresa, resistência, experimentação e adoção</b>. Cada pessoa vai no seu ritmo. Informação ajuda no começo, e treino ajuda no meio.','Quem ainda está na surpresa não absorve o manual inteiro.']],
F:{t:'Projeto de mudança',m:'Líder transformador',c:[
['Plano de uma página','Responda: <b>por que</b> mudar, <b>o que</b> muda, <b>quem</b> é afetado, <b>como</b> vamos treinar, <b>quando</b> começa e <b>como</b> saberemos que deu certo.','Se não cabe em uma página, talvez sejam duas mudanças ao mesmo tempo.'],
['Encontre aliados','Convide para o teste alguém <b>respeitado pelos colegas</b>, e não só quem já concorda com você. A opinião dele vale mais que dez comunicados.','“Você conhece essa bancada melhor que eu. Me ajuda a testar e apontar o que está ruim?”']],
a:[{k:'c',q:'O que a situação pede?',g:['Direção','Autonomia'],i:[['Primeiro dia na máquina',0],['Colaborador experiente criando uma peça',1],['Emergência no galpão',0],['Equipe madura planejando a vitrine',1]],e:'Mudar de estilo não é incoerência. É ler a situação.'},
{k:'p',q:'Ligue a fase à melhor ajuda.',i:[['Surpresa','Informação simples e clara'],['Resistência','Escuta das preocupações'],['Experimentação','Treino e tempo para errar'],['Adoção','Reconhecimento e padrão']],e:'Ajuda certa na hora certa acelera a mudança.'},
{k:'d',q:'<b>Caso fictício.</b> O novo sistema de estoque começa segunda. Reginaldo, o mais antigo, diz que não vai usar.',o:[['Aviso que é obrigatório e ponto.',0,'Ele usou pela metade, e os erros apareceram um mês depois.'],['Deixo Reginaldo de fora.',0,'O estoque ficou com dois controles que não batiam.'],['Pergunto o que o preocupa, treino com ele antes e peço ajuda para ajustar.',1,'Ele tinha medo de errar na frente dos outros. Depois do treino, passou a ensinar os colegas.']]}],f:'Hersey e Blanchard, liderança situacional; Bass e Avolio, liderança transformacional; John Kotter, gestão da mudança'},
P:[['Pessoa nova em tarefa de risco precisa de:',['Total autonomia','Direção clara','Competição','Distância'],1,0],['Diante de um problema trazido pela equipe:',['Resolva na hora','Ignore','Pergunte o que já tentou e que opções vê','Mande para o RH'],2,1],['Na fase de resistência, o que mais ajuda é:',['Escutar as preocupações','Punir','Apressar','Dar o manual inteiro'],0,2],['Um bom aliado para testar a mudança é:',['Quem sempre concorda','O mais novo','Quem fala mais alto','Quem é respeitado pelos colegas'],3,3]],
G:['Exemplo, sentido, desafio e cuidado individual.','Ajuste o estilo à pessoa e à situação.','Pergunte antes de dar a resposta.','Resistência é informação.','Plano de uma página e vitórias pequenas.']},
auto:{c:[
['Forças também contam','Não olhe só para o que falta. Use um <b>ponto forte</b> para apoiar o que é difícil. Crescer a partir do que já funciona dá mais energia.','Bom em organizar, inseguro para falar? Comece pelas reuniões com um roteiro.'],
['Aprenda ensinando','Explicar a um colega o que você acabou de aprender mostra o que ficou claro e o que ainda está confuso.','Depois de um curso, conte três ideias à equipe em cinco minutos.'],
['Descanso faz parte','Sem sono e pausa, a atenção e a memória pioram. Autodesenvolvimento não é fazer mais horas. É escolher melhor.','Estudar 20 minutos descansado rende mais que duas horas exausto.']],
F:{t:'Seu plano de 30 dias',m:'Dono do próprio caminho',c:[
['Monte o seu mês','<b>Semana 1:</b> peça feedback a duas pessoas. <b>Semana 2:</b> escolha um foco e estude. <b>Semana 3:</b> pratique em uma situação real. <b>Semana 4:</b> revise e escolha o próximo passo.','Coloque um lembrete no celular para cada semana, agora.'],
['Diário de cinco minutos','Três perguntas no fim do dia: o que fiz bem? O que faria diferente? O que vou testar amanhã? Escrever organiza o pensamento.','“Fiz bem: ouvi o Alan. Diferente: não interromper. Amanhã: anotar antes de responder.”']],
a:[{k:'o',q:'Ordene o plano de 30 dias.',i:['Pedir feedback a duas pessoas','Escolher um foco e estudar','Praticar em uma situação real','Revisar e definir o próximo passo'],e:'Um mês, um foco. No fim do ano, são doze avanços.'},
{k:'c',q:'Boa estratégia de aprendizagem?',g:['Boa','Fraca'],i:[['Explicar a um colega o que aprendeu',0],['Fazer cinco cursos ao mesmo tempo',1],['Praticar um pouco várias vezes na semana',0],['Só reler a apostila na véspera',1],['Pedir retorno depois de tentar',0]],e:'Praticar, espaçar e receber retorno fixam mais do que reler.'},
{k:'d',q:'<b>Situação.</b> Na terceira semana, você falhou dois dias no seu hábito.',o:[['Desisto, não tenho disciplina.',0,'Um tropeço virou abandono.'],['Dobro a meta para compensar.',0,'Ficou pesado, e você parou de vez.'],['Retomo hoje, com uma versão menor.',1,'O hábito voltou. O que vale é recomeçar rápido.']]}],f:'Boas práticas de aprendizagem: prática espaçada e recuperação ativa; Carol Dweck, Mindset'},
P:[['Um ponto forte pode:',['Ser ignorado','Apoiar o que é difícil','Substituir o estudo','Atrapalhar'],1,0],['Ensinar a um colega ajuda porque:',['Mostra o que você entendeu de verdade','Dá status','Economiza curso','Evita a prática'],0,1],['O que mais fixa o aprendizado:',['Reler na véspera','Muitos cursos juntos','Praticar aos poucos e receber retorno','Só assistir'],2,3],['Falhou dois dias no hábito. O melhor é:',['Desistir','Dobrar a meta','Esperar o próximo mês','Retomar hoje, em versão menor'],3,3]],
G:['Junte autoavaliação, feedback e resultados.','Escolha um foco por mês.','Pequeno e repetido vence o grande e abandonado.','Peça exemplo, agradeça e aplique o feedback.','Tropeçou? Recomece hoje.']}
});
for(const k in MAIS){const c=CURSOS[k],m=MAIS[k];m.c.forEach((x,i)=>c.F[i].c.push(x));c.F.push(m.F);c.P.push(...m.P);c.G=m.G}
/* ===== TRILHA DE VENDEDORAS: 6 treinamentos. h = [título, história, o que vai entender, desfecho, frase, práticas, missão na loja] ===== */
const TV='Trilha Equipe de Loja e Vendedoras';
CURSOS['vd-ie']={ft:'flor',prog:TV,n:'Inteligência emocional',p:'vendedoras',ic:'FaHeart',cor:'#5f7254',d:'Perceber o que você sente, cuidar da reação e vender bem até nos dias difíceis.',F:[
{t:'Perceber o que você sente',m:'Termômetro ligado',h:['O cliente das 15h pagou pela briga das 9h',['Às nove da manhã, Dora discutiu com o irmão pelo telefone. Guardou o celular, prendeu o crachá e pensou: “deixa para lá”.','Às três da tarde, uma cliente pediu para ver mais um tamanho. Era o quarto. Dora respondeu “só tem esse”, sem nem olhar o estoque. A cliente agradeceu e saiu.','A discussão das nove não ficou em casa. Veio junto, em silêncio, e atendeu a cliente no lugar dela. Emoção que a gente não percebe não some. Ela trabalha escondida.'],'O que é inteligência emocional e como notar a emoção antes que ela atenda por você.','No dia seguinte, Dora fez um teste: antes de abrir a loja, deu nome ao que sentia. “Hoje estou irritada, e não é com ninguém daqui.” O tamanho que faltava estava no estoque. Ela só precisou olhar.','O que você nomeia, você consegue conduzir.',[0],'Três vezes por dia, pare por dez segundos e complete a frase: “agora eu estou me sentindo…”.'],c:[
['O que é inteligência emocional','É a capacidade de <b>perceber</b>, <b>entender</b> e <b>conduzir</b> as emoções, as suas e as dos outros. O conceito foi apresentado pelos psicólogos Peter Salovey e John Mayer, em 1990, e ficou popular com o livro de Daniel Goleman. Não é ser calmo o tempo todo. É não deixar a emoção decidir sozinha.','Sentir raiva de uma grosseria é humano. Responder com outra grosseria é uma escolha.'],
['O corpo avisa primeiro','Antes do pensamento, vem o sinal: mandíbula apertada, calor no rosto, ombro tenso, voz mais rápida. Quem conhece os próprios sinais ganha alguns segundos de vantagem.','Se a sua voz acelera quando a loja enche, esse é o seu alarme. Ele avisa que é hora de respirar.'],
['Dê o nome certo','“Estou mal” diz pouco. Estou <b>frustrada</b>, <b>cansada</b>, <b>insegura</b> ou <b>sobrecarregada</b>? Cada emoção pede uma solução diferente. Cansaço pede pausa. Insegurança pede preparo. Frustração pede conversa.','“Não é preguiça de atender. É insegurança, porque ainda não conheço a coleção nova.” Agora dá para resolver.'],
['Conheça os seus gatilhos','Gatilho é a situação que costuma disparar uma reação forte. Pode ser a comparação de vendas, o cliente que não responde ao bom-dia ou a cobrança no fim do mês. Você não evita todos, mas pode se preparar para eles.','“Cliente que fala no telefone me tira do sério.” Sabendo disso, dá para combinar antes como agir.']],
a:[{k:'p',q:'Ligue a emoção ao cuidado que ela pede.',i:[['Cansaço','Uma pausa de verdade'],['Insegurança com a coleção nova','Estudar e provar as peças'],['Frustração com um colega','Uma conversa em particular'],['Sobrecarga com a loja cheia','Pedir ajuda e definir prioridades']],e:'Quando o nome está certo, o cuidado também fica certo.'}],f:'Salovey e Mayer, Emotional Intelligence (1990); Daniel Goleman, Inteligência Emocional (1995)'},
{t:'Respirar antes de responder',m:'Pausa de ouro',h:['A resposta estava na ponta da língua',['“Nossa, tudo isso por um pano velho?” A frase veio alta, na frente de outros clientes. Iara segurava uma jaqueta que tinha levado dias para ficar pronta.','Ela sentiu o rosto ferver. Tinha a resposta perfeita, afiada e merecida. Bastava abrir a boca.','Entre o que o cliente diz e o que você responde existe um espaço. Ele dura dois segundos. É pequeno, mas cabe nele tudo o que diferencia uma discussão de uma venda.'],'Como criar uma pausa, mudar a leitura da situação e responder com firmeza e calma.','Iara soltou o ar devagar e virou a jaqueta do avesso: “Posso te mostrar como ela foi feita?”. O cliente não pediu desculpas. Mas passou a mão na costura, e quem estava em volta se aproximou para ouvir.','Dois segundos de pausa valem mais do que uma hora de arrependimento.',[0],'Escolha uma frase de pausa e use nesta semana: “Entendi. Deixa eu te mostrar uma coisa.”'],c:[
['A pausa que muda tudo','Quando a emoção sobe, o corpo se prepara para brigar ou fugir. Solte o ar <b>mais devagar do que puxou</b>, duas ou três vezes. Isso ajuda a baixar a aceleração e devolve a clareza.','Puxe o ar contando até três. Solte contando até seis. O cliente nem percebe.'],
['Mude a leitura, mude a reação','Antes de concluir “ele quer me humilhar”, pergunte: <b>que outra explicação existe?</b> Pode ser pressa, vergonha do preço ou um dia ruim. Você não desculpa a grosseria. Só deixa de levar para o lado pessoal.','“Ela está seca comigo” pode ser “ela está com medo de gastar demais”.'],
['Firme não é ríspido','Regular a emoção não é engolir tudo. Você pode colocar limite com calma: diga o que está acontecendo, o que você pode fazer e o que não aceita.','“Quero muito te ajudar. Para isso, preciso que a gente converse com respeito.”'],
['Quando a pausa não basta','Se houver ofensa, ameaça, discriminação ou assédio, você <b>não precisa aguentar</b>. Afaste-se, chame a liderança e procure o RH ou a Ouvidoria. Nenhuma venda vale a sua dignidade.','“Vou chamar a gerente para continuar o seu atendimento.” E saia de perto.']],
a:[{k:'o',q:'Um cliente foi grosseiro. Coloque a sua reação na melhor ordem.',i:['Notar o sinal no corpo','Soltar o ar devagar','Pensar em outra explicação para a atitude','Responder com calma e oferecer ajuda'],e:'Primeiro o corpo, depois o pensamento, por último a palavra.'}],f:'James Gross, estudos sobre regulação emocional; Daniel Goleman, Inteligência Emocional (1995)'},
{t:'Ler a emoção do cliente',m:'Leitura fina',h:['“É só para olhar”, disse ela, com os olhos cheios d’água',['A cliente entrou devagar e repetiu a frase de sempre: “só estou olhando”. Uma vendedora sorriu e voltou para o balcão. Correto, educado, automático.','Rute reparou em outra coisa. A mulher segurava uma camisa masculina havia muito tempo, sem olhar a etiqueta.','“É bonita essa cor”, disse Rute, baixinho. E esperou. “Era a cor preferida do meu pai”, respondeu a cliente. A conversa que veio depois não estava em nenhum roteiro de venda.'],'Como perceber o que a pessoa sente e ajustar o seu atendimento sem invadir.','Ela não levou a camisa. Levou uma peça feita com um tecido daquela cor. Voltou um mês depois e perguntou por Rute, pelo nome.','A palavra diz uma parte. O resto está no jeito.',[0],'Em um atendimento por dia, observe a pessoa por cinco segundos antes de dizer a primeira frase.'],c:[
['Empatia é ler, não adivinhar','Empatia é tentar entender o que a pessoa sente e precisa. Observe o ritmo, o tom, a postura e o olhar. Depois, <b>confira</b> com uma pergunta, em vez de concluir sozinha.','“Percebi que você voltou nesta peça. Quer ver no corpo?”'],
['Combine o ritmo','Quem está com pressa quer objetividade. Quem está indeciso quer companhia. Quem está tímido quer espaço. O mesmo atendimento, dado igual para todos, serve bem a poucos.','Cliente olhando o relógio: “Me diz a ocasião e eu separo três opções em dois minutos”.'],
['Valide antes de resolver','Reconhecer o que a pessoa sente acalma mais do que uma explicação. <b>Validar</b> não é concordar com tudo. É mostrar que você entendeu.','“Imagino a sua frustração. Era para a festa de hoje. Vamos ver o que dá para fazer agora.”'],
['Respeite o limite','Se a pessoa não quer conversa, isso também é um sinal. Diga onde você está e deixe a porta aberta. Nunca comente o corpo, a idade ou a vida pessoal.','“Fique à vontade. Meu nome é Rute, estou logo ali.”']],
a:[{k:'p',q:'O que cada cliente está mostrando? Ligue à melhor atitude.',i:[['Olha o relógio e anda rápido','Oferecer poucas opções, com agilidade'],['Pega e devolve a mesma peça três vezes','Perguntar qual é a dúvida'],['Responde baixo e desvia o olhar','Dar espaço e dizer onde você está'],['Conta a história da ocasião, animado','Ouvir, perguntar e sonhar junto']],e:'O cliente mostra como quer ser atendido. Basta observar.'}],f:'Daniel Goleman, Inteligência Emocional (1995)'},
{t:'Recomeçar depois do “não”',m:'Fôlego novo',h:['Sete “nãos” antes do almoço',['Era meio-dia, e Clea tinha atendido sete pessoas. Nenhuma venda. No oitavo atendimento, ela já se aproximou com o “não” no rosto: “Oi, qualquer coisa, me chama”.','O cliente percebeu. As pessoas percebem. E virou o oitavo.','A cabeça dela contava uma história: “hoje não é o meu dia”. E ela trabalhava, sem querer, para que a história fosse verdade.'],'Como lidar com a rejeição, a meta e o cansaço sem perder o brilho. A tarde é sua.','Clea não vendeu para todo mundo naquela tarde. Vendeu para quem chegou depois, porque voltou a estar presente. A meta do dia não veio inteira. A confiança dela, sim.','Cada cliente merece a primeira versão de você.',[0,1],'No fim do turno, anote uma coisa que você fez bem, mesmo que não tenha virado venda.'],c:[
['O “não” é para a peça, não para você','A pessoa recusou um produto, um preço ou um momento. Quando você transforma isso em “não sou boa nisso”, leva o peso para o próximo atendimento.','Troque “eu não consegui vender” por “essa peça não era para ela. O que eu descobri?”.'],
['Cuidado com a história que você conta','Palavras como <b>sempre</b>, <b>nunca</b> e <b>ninguém</b> costumam ser exagero do cansaço. Procure o fato: quantos atendimentos? O que funcionou em algum deles?','“Ninguém compra” vira “sete não compraram, e três perguntaram de tamanho. Vou falar com o estoque”.'],
['Olhe para o que você controla','Você não controla o movimento da rua nem o bolso do cliente. Controla a recepção, as perguntas, a peça que apresenta e o jeito de se despedir. Concentre a energia aí.','Meta do dia é resultado. “Fazer duas perguntas antes de oferecer” é ação. Comece pela ação.'],
['Ritual de recomeço','Entre um atendimento e outro, faça algo curto que marque o fim do anterior: beber água, arrumar uma arara, respirar. E lembre: se o desânimo durar semanas ou atrapalhar a sua vida, procure apoio de um profissional de saúde. Isso também é cuidado.','Dobrou a peça, fechou o assunto. O próximo cliente não conhece o anterior.']],
a:[{k:'d',q:'<b>Parte 1.</b> Você teve sete atendimentos sem venda. O oitavo cliente entra agora.',o:[['Espero ele me chamar. Hoje não está rendendo.',0,'Ele olhou em volta, não encontrou ninguém e saiu.'],['Tomo um gole de água, respiro e recebo como se fosse o primeiro do dia.',1,'Ele sorriu de volta e contou que procurava um presente.'],['Vou direto ao ponto: preciso vender hoje.',0,'Ele sentiu a pressão e disse que voltaria depois.']]},{k:'d',q:'<b>Parte 2.</b> Ele leva só uma peça pequena. No fechamento, a meta ficou longe. O que você faz com isso?',o:[['Concluo que não nasci para vendas.',0,'O pensamento foi para casa com você e voltou no dia seguinte.'],['Culpo a localização da loja.',0,'Pode até pesar, mas não ajudou a mudar nada amanhã.'],['Anoto o que funcionou, o que travou e escolho uma coisa para testar amanhã.',1,'Você percebeu que faltavam tamanhos e avisou a gerente. Amanhã começa melhor.']]}],f:'Aaron Beck, terapia cognitiva; Daniel Goleman, Inteligência Emocional (1995)'}],
P:[['Inteligência emocional é:',['Não sentir raiva','Perceber, entender e conduzir as emoções','Sorrir o tempo todo','Esconder o que sente'],1,0],['Diante de uma grosseria, o primeiro passo é:',['Responder na mesma altura','Sair sem explicar','Notar o sinal no corpo e soltar o ar devagar','Dar desconto'],2,1],['Validar a emoção do cliente é:',['Mostrar que você entendeu o que ele sente','Concordar com tudo','Prometer o que ele quiser','Mudar de assunto'],0,2],['Depois de um “não”, o melhor é:',['Pensar que você não é boa nisso','Insistir até ele levar','Evitar o próximo cliente','Separar o fato da história e recomeçar'],3,3],['Em caso de ofensa ou assédio, você deve:',['Aguentar, pois é cliente','Afastar-se, chamar a liderança e procurar o RH','Discutir na frente de todos','Pedir demissão'],1,1]],
G:['Dê nome ao que sente antes de abrir a loja.','Solte o ar mais devagar do que puxou.','Pergunte: que outra explicação existe?','Observe cinco segundos antes de falar.','O “não” é para a peça. O próximo cliente é novo.']};

CURSOS['vd-cnv']={ft:'preto',prog:TV,n:'Comunicação não violenta',p:'vendedoras',ic:'FaComments',cor:'#cb4f36',d:'Falar com clareza e respeito com o cliente, a equipe e a liderança.',F:[
{t:'Fato ou julgamento',m:'Olhar de câmera',h:['“Aquela cliente é chata”',['A cliente provou nove peças e não levou nenhuma. Quando saiu, Nair comentou com a colega: “Que chata! Só veio bagunçar”.','Na semana seguinte, a mesma mulher voltou. A colega, avisada, atendeu sem vontade. Ela provou duas peças, percebeu o clima e foi embora de vez.','O fato era: provou nove peças. O julgamento era: chata. O fato abria uma pergunta: o que ela não encontrou? O julgamento só fechou a porta.'],'O que é Comunicação Não Violenta e como separar o que aconteceu do que você achou.','Meses depois, Nair descobriu que a mulher procurava uma roupa para uma entrevista e não sabia o que combinava com o trabalho novo. Ela precisava de ajuda. Tinha recebido um rótulo.','O rótulo encerra a conversa. O fato começa.',[0],'Hoje, quando pensar “esse cliente é…”, troque por “esse cliente fez…”.'],c:[
['O que é CNV','A <b>Comunicação Não Violenta</b> foi criada pelo psicólogo Marshall Rosenberg. Ela propõe um caminho em quatro passos: <b>observação</b>, <b>sentimento</b>, <b>necessidade</b> e <b>pedido</b>. Serve para falar com honestidade sem atacar, e para ouvir sem se defender.','Não é falar baixinho nem concordar com tudo. É ser claro sem ferir.'],
['Pense como uma câmera','Observação é o que uma câmera filmaria: ação, hora, quantidade. Julgamento é a nossa opinião sobre aquilo. Quando misturamos os dois, a outra pessoa escuta uma acusação.','“Você chegou às 10h20” é fato. “Você não tem compromisso” é julgamento.'],
['Palavras que acendem briga','<b>Sempre</b>, <b>nunca</b>, <b>tudo</b> e <b>ninguém</b> quase nunca são fatos. A pessoa se defende procurando a exceção, e o assunto principal se perde.','Troque “você nunca repõe a arara” por “ontem e hoje a arara ficou sem reposição”.'],
['Com o cliente também vale','Julgar pela roupa, pela idade, pelo corpo, pela cor ou pelo jeito de falar é injusto e pode ser crime. Além disso, custa vendas. Atenda o que a pessoa <b>mostra e diz</b>, e não o que você imaginou.','“Esse aí não vai comprar” não é observação. É aposta. E costuma ser cara.']],
a:[{k:'c',q:'É fato ou julgamento?',g:['Fato','Julgamento'],i:[['A cliente provou nove peças',0],['Ela só veio bagunçar',1],['O provador ficou com seis peças no chão',0],['Ele tem cara de quem não compra',1],['A colega saiu dez minutos antes do combinado',0],['Ela é folgada',1]],e:'Se a câmera não filma, é opinião.'}],f:'Marshall Rosenberg, Comunicação Não Violenta'},
{t:'O que está por trás da frase',m:'Ouvido atento',h:['“Vocês são todos iguais!”',['O cliente falou isso antes mesmo de dizer bom-dia. Trazia uma sacola e uma cara fechada. Bete sentiu a injustiça na hora: ela nunca o tinha visto.','Podia responder “iguais a quem?”. Seria justo. E inútil.','Em vez disso, ela se perguntou: o que ele precisa, por trás dessa frase? Talvez alguém não tenha ouvido. Talvez ele já tenha contado a mesma história três vezes.'],'Como ouvir sentimentos e necessidades, até quando chegam embrulhados em reclamação.','“Parece que você já tentou resolver e ninguém te ouviu. É isso?” Ele parou. “É a terceira vez que eu venho.” A voz já era outra. Em dez minutos, estava resolvido.','Por trás do ataque, quase sempre há um pedido mal embrulhado.',[0],'Na próxima reclamação, antes de explicar qualquer coisa, diga o que você entendeu e pergunte: “é isso?”.'],c:[
['Sentimento é termômetro','Sentimentos mostram se uma necessidade foi atendida ou não. Cliente irritado, ansioso ou decepcionado está dizendo que algo importante faltou.','Irritação na fila pode ser necessidade de <b>respeito pelo tempo</b>.'],
['Necessidades são comuns a todos','Ser ouvido, ter clareza, segurança, respeito, autonomia, cuidado. Quando você descobre a necessidade, aparecem várias soluções. Quando discute a frase, só aparece briga.','“Quero falar com o gerente!” pode ser “preciso ter certeza de que alguém vai resolver”.'],
['Confirme em uma frase','Use o modelo: <b>“Você está [sentimento] porque precisa de [necessidade]. É isso?”</b>. Se errar, a pessoa corrige, e vocês ficam mais perto da solução.','“Você está preocupado porque precisa da peça até sábado. É isso?”'],
['Cuidado com a pressa de explicar','“É que o sistema…”, “é que a fábrica…”. A explicação dada cedo demais soa como desculpa. Primeiro a pessoa precisa se sentir ouvida. Depois, ela consegue ouvir.','Ouça, confirme, resolva. Só então explique, se for útil.']],
a:[{k:'p',q:'Ligue a frase do cliente à necessidade provável.',i:[['“Já é a terceira vez que eu venho!”','Ser ouvido e ter solução'],['“Mas isso não vai desbotar?”','Segurança na compra'],['“Estou só olhando, obrigado.”','Autonomia e espaço'],['“Vai demorar muito?”','Respeito pelo tempo']],e:'Você responde melhor quando responde à necessidade, e não ao tom.'}],f:'Marshall Rosenberg, Comunicação Não Violenta'},
{t:'Pedir com clareza e dizer não',m:'Voz firme',h:['O desconto que ela não podia dar',['“Me dá vinte por cento e eu levo agora.” O cliente já estava com o cartão na mão. Era quase fim do mês, e a meta estava ali, a um “sim” de distância.','Sueli não podia dar. Mas teve medo de perder a venda e respondeu: “Ah, não sei, talvez, deixa eu ver…”. Passaram dez minutos. Ele se irritou com a demora, e não com a resposta.','Um “não” claro e gentil respeita o tempo dos dois. Um “talvez” cheio de medo frustra todo mundo.'],'Como fazer pedidos que as pessoas conseguem atender e dizer não sem perder a relação.','Na vez seguinte, ela disse: “Esse desconto eu não consigo. O que eu posso fazer é te mostrar uma opção que cabe no valor que você quer”. O cliente respeitou. E escolheu.','“Não” com alternativa é uma forma de cuidado.',[0],'Treine em voz alta o seu “não” gentil: o motivo, em uma frase, e o que você pode oferecer.'],c:[
['Pedido claro tem ação e prazo','Peça o que você <b>quer</b>, e não o que não quer. Diga a ação, quando e para quem. “Colabora mais” ninguém sabe cumprir.','“Você pode repor a arara da entrada até as 14h?”'],
['Pedido não é exigência','No pedido, a pessoa pode propor outro caminho. Se só existe uma resposta aceita, seja honesta e diga que é um combinado da loja, explicando o motivo.','“O provador recebe até seis peças por vez. Assim ninguém espera demais.”'],
['A fórmula do “não” gentil','<b>Reconheça</b> o pedido, <b>explique</b> o limite em uma frase e <b>ofereça</b> uma alternativa real. Sem mentira e sem pedir desculpas dez vezes.','“Entendo que você queria hoje. Essa peça é única e já foi reservada. Posso te mostrar uma parecida?”'],
['Não prometa para agradar','Uma promessa quebrada custa mais do que um “não” honesto. Se depender de outra pessoa, diga que vai verificar e quando volta com a resposta. E volte.','“Vou confirmar com a gerente e te respondo até as 17h.”']],
a:[{k:'d',q:'O cliente pede: “Guarda essa peça para mim até a semana que vem?”. A loja só reserva até o fim do dia. O que você diz?',o:[['“Claro, pode deixar!”',0,'A peça foi vendida na quinta. Ele voltou na segunda e se sentiu enganado.'],['“Não dá.”',0,'A informação estava certa, mas ele saiu com a sensação de porta fechada.'],['“Consigo guardar até o fim do dia. Se quiser, confirmo se há outra forma e te aviso ainda hoje.”',1,'Ele agradeceu a sinceridade e voltou antes de a loja fechar.']]}],f:'Marshall Rosenberg, Comunicação Não Violenta'},
{t:'CNV entre colegas',m:'Time que conversa',h:['“Aquela venda era minha”',['Olga atendeu a cliente por quarenta minutos na terça. Na quinta, a cliente voltou e comprou com Vilma. Olga soube pelo grupo de mensagens, com direito a parabéns.','Ninguém disse nada. Mas as duas pararam de cobrir o provador uma da outra. Em uma semana, a loja inteira tinha escolhido um lado.','Uma venda tinha virado uma guerra fria. E a cliente, que não sabia de nada, começou a achar a loja estranha.'],'Como usar os quatro passos para falar do que incomoda sem estragar a relação. Você é Olga.','As duas levaram à gerente uma proposta de regra para casos assim. A venda antiga não mudou de mãos. O clima mudou. E a regra evitou a próxima briga.','Conversa difícil adiada vira clima pesado.',[0,1],'Escolha um incômodo pequeno e converse nesta semana, em particular, usando os quatro passos.'],c:[
['Os quatro passos em uma fala','<b>Quando</b> (fato), <b>eu me sinto</b> (sentimento), <b>porque preciso de</b> (necessidade). <b>Você pode</b> (pedido)?','“Quando vi a venda no grupo, fiquei frustrada, porque para mim é importante ter o trabalho reconhecido. A gente pode combinar uma regra?”'],
['Hora e lugar importam','Conversa delicada pede lugar reservado e cabeça fria. Nunca no salão, na frente do cliente, nem por mensagem.','“Podemos conversar cinco minutos depois do almoço?”'],
['Falar com, e não falar de','Contar para todo mundo alivia por um instante e espalha o problema. Fale com quem pode resolver: a pessoa, primeiro. Se não funcionar, a liderança.','Três pessoas sabendo e a colega não sabendo: isso é fofoca, e não solução.'],
['Quando é a sua vez de ouvir','Se alguém trouxer um incômodo a você, agradeça, pergunte e procure a parte que faz sentido. Você não precisa concordar com tudo para cuidar da relação.','“Não percebi que tinha te afetado. Me conta como foi para você?”']],
a:[{k:'o',q:'<b>Parte 1.</b> Monte a fala de Olga na ordem da CNV.',i:['“Vilma, a cliente que atendi na terça comprou com você na quinta.”','“Eu fiquei frustrada quando soube pelo grupo,”','“porque preciso que o trabalho de cada uma seja considerado.”','“Podemos levar à gerente uma regra para esses casos?”'],e:'Fato, sentimento, necessidade e pedido. Nenhuma acusação.'},{k:'d',q:'<b>Parte 2.</b> Vilma responde, na defensiva: “Eu nem sabia que ela era sua cliente!”.',o:[['“Sabia, sim. Todo mundo sabia.”',0,'Ela se fechou, e a conversa virou disputa.'],['“Pode ser que você não soubesse mesmo. Por isso queria combinar um jeito de avisar.”',1,'Vilma relaxou e sugeriu anotar o nome no controle de atendimento.'],['“Deixa para lá, então.”',0,'O assunto não foi embora. Só ficou sem dono.']]}],f:'Marshall Rosenberg, Comunicação Não Violenta'}],
P:[['“A cliente provou nove peças” é:',['Um julgamento','Uma observação','Uma ofensa','Um pedido'],1,0],['Diante de “vocês são todos iguais!”, o melhor é:',['Explicar que você é diferente','Ignorar','Confirmar o que a pessoa precisa','Chamar a segurança'],2,1],['Um bom “não” ao cliente tem:',['Muitos pedidos de desculpa','Uma mentira educada','Só a palavra não','Reconhecimento, motivo e alternativa'],3,2],['A ordem da CNV é:',['Observação, sentimento, necessidade e pedido','Pedido, crítica, conselho e perdão','Sentimento, culpa, cobrança e prazo','Fato, bronca, silêncio e pedido'],0,3],['Um incômodo com a colega deve ser tratado:',['No grupo de mensagens','No salão, na hora','Em particular, com ela','Com as outras colegas'],2,3]],
G:['Descreva o que a câmera filmaria.','“Você precisa de… É isso?”','Não prometa para agradar.','“Não” gentil: reconheça, explique, ofereça.','Fale com a pessoa, e não da pessoa.']};

CURSOS['vd-encanta']={ft:'palma',prog:TV,n:'O jeito Disney de encantar os clientes',p:'vendedoras',ic:'FaMagic',cor:'#f1b241',d:'As cinco chaves, o cuidado com os detalhes e a arte de transformar um erro em confiança.',F:[
{t:'As cinco chaves',m:'Chaveiro completo',h:['O sorriso certo na hora errada',['Imagine a cena: uma pessoa pede uma foto, sorrindo. Ao mesmo tempo, uma criança começa a subir em uma grade. Quem trabalha ali tem um segundo para escolher. Simpatia ou segurança?','Nos parques da Disney, a resposta já está decidida antes de a cena acontecer. Existe uma ordem de prioridades, ensinada a quem trabalha com o público. A segurança vem primeiro. Sempre.','A gentileza deles impressiona. Mas o segredo não é ser simpático por talento. É ter critérios tão claros que qualquer pessoa sabe o que fazer, até na correria.'],'Quais são as cinco chaves do atendimento Disney e como usar essa ordem na loja.','Na loja, a cena é outra: um cabide caído no corredor, um cliente chamando, o telefone tocando. Quem conhece a ordem tira o cabide do chão, sorri para o cliente e deixa o telefone por último. Tudo em dez segundos.','Encantamento não é mágica. É critério.',[0],'Antes de abrir a loja, passe pelas cinco chaves: está seguro? Acolhedor? Para todos? Bonito? Ágil?'],c:[
['Cinco chaves, nesta ordem','Segurança, cortesia, inclusão, espetáculo e eficiência. Em inglês: <i>safety, courtesy, inclusion, show, efficiency</i>. Quando duas coisas competem, vale a que vem antes. A inclusão foi acrescentada em 2020, às quatro que já existiam.','Fila grande não justifica grosseria: a cortesia vem antes da eficiência.'],
['Segurança e cortesia','<b>Segurança:</b> piso seco, corredor livre, escada guardada, alfinete recolhido. <b>Cortesia:</b> tratar cada pessoa como convidada, com nome, olhar e gentileza.','Alfinete esquecido na barra: não há sorriso que compense.'],
['Inclusão e espetáculo','<b>Inclusão:</b> todas as pessoas devem se sentir bem-vindas e respeitadas. <b>Espetáculo:</b> tudo o que o cliente vê, ouve e sente conta a história da marca: vitrine, música, cheiro, uniforme e postura.','Provador com espaço, espelho limpo e uma vendedora que fala com a pessoa, e não com o acompanhante.'],
['Eficiência por último, mas presente','Ser ágil importa muito. Só não pode custar as outras quatro. Eficiência boa é invisível: o cliente sente que tudo fluiu.','Máquina de cartão carregada, sacolas à mão e troco pronto antes de abrir.']],
a:[{k:'o',q:'Tudo acontece ao mesmo tempo. Coloque na ordem das chaves.',i:['Secar a água no corredor (segurança)','Cumprimentar quem acabou de entrar (cortesia)','Liberar o acesso ao provador para uma cadeira de rodas (inclusão)','Arrumar a peça torta na vitrine (espetáculo)','Adiantar as etiquetas da reposição (eficiência)'],e:'Com a ordem clara, você decide rápido e sem culpa.'}],f:'Disney Institute, artigo sobre padrões de atendimento; Disney Parks Blog (chave da inclusão). Conteúdo educativo independente, sem vínculo com a Disney'},
{t:'No palco e nos bastidores',m:'Em cena',h:['A conversa que o cliente não devia ouvir',['A loja estava linda. Música boa, luz certa, arara impecável. Atrás do balcão, duas vendedoras comentavam a escala: “De novo eu no domingo? Um absurdo”.','A cliente, a dois metros, ouviu tudo. Continuou olhando as peças, mas alguma coisa se quebrou. Ela já não estava em um lugar especial. Estava no meio do problema de alguém.','Na Disney, usa-se uma ideia do teatro: existe o palco, onde o público vê, e existem os bastidores, onde a equipe conversa, descansa e resolve. As duas partes são importantes. O que não pode é uma invadir a outra.'],'Como cuidar do que o cliente vê e ouve, sem deixar de ser você.','A reclamação da escala era justa. No dia seguinte, foi levada à gerente, na sala, e foi ouvida. No salão, a música voltou a ser a única coisa que se escutava.','O salão é o palco. O problema tem outro lugar.',[0],'Faça o teste do cliente: entre pela porta da frente e olhe a loja como se fosse a primeira vez.'],c:[
['Você está em cena','Para o cliente, <b>você é a marca</b>. Postura, celular na mão, conversa paralela e cansaço à mostra fazem parte da experiência, mesmo sem intenção.','Celular no bolso e corpo virado para a porta já dizem: “eu estava esperando você”.'],
['Bastidor também é direito','Estar em cena não é fingir felicidade o dia inteiro. Por isso existem pausa, lugar reservado e gente para conversar. Quem não tem bastidor acaba desabando no palco.','“Preciso de cinco minutos” é uma frase profissional.'],
['Todo detalhe fala','Um cabide virado, uma lâmpada queimada ou uma etiqueta rasgada contam uma história. O cliente talvez não saiba dizer o que está errado, mas sente.','Regra simples: viu, arrumou. Não importa de quem é o setor.'],
['Personagem é papel, não máscara','Na loja, o seu papel é o de <b>anfitriã</b>: alguém que recebe em casa. Isso cabe no seu jeito, tímido ou falante. O encanto vem da atenção, e não do exagero.','Quem é tímida encanta ao lembrar o que o cliente disse na última visita.']],
a:[{k:'c',q:'Isso é para o palco ou para os bastidores?',g:['Palco','Bastidores'],i:[['Receber com o olhar e um sorriso',0],['Reclamar da escala',1],['Contar a história da peça',0],['Resolver um desentendimento com a colega',1],['Responder mensagem pessoal',1],['Elogiar a colega na frente do cliente',0]],e:'Bastidor não é proibido. Só acontece em outro lugar.'}],f:'Disney Institute e Theodore Kinni, O Jeito Disney de Encantar os Clientes. Conteúdo educativo independente, sem vínculo com a Disney'},
{t:'Conhecer para surpreender',m:'Detalhe que encanta',h:['Ela lembrou do cachorro',['A cliente tinha vindo uma vez, dois meses antes. Na época, comentou de passagem que procurava algo confortável para passear com o cachorro, o Paçoca.','Quando voltou, ouviu: “Oi! E o Paçoca, gostou da caminhada?”. Ela riu alto, e contou essa história para três amigas.','Custou zero reais. Não foi brinde, nem desconto, nem laço de fita. Foi atenção guardada e devolvida na hora certa.'],'Como entender o que o cliente precisa, quer e sente, e criar pequenos momentos memoráveis.','A cliente voltou com uma das amigas. A amiga entrou perguntando: “É aqui que lembram do cachorro?”.','O cliente esquece o preço. Não esquece como foi lembrado.',[0],'Depois de um bom atendimento, anote um detalhe que o cliente contou por vontade própria. Use na próxima visita.'],c:[
['A bússola do cliente','O livro da Disney sugere olhar em quatro direções: <b>necessidades</b> (o que a pessoa precisa), <b>desejos</b> (o que ela sonha), <b>expectativas prontas</b> (a ideia que ela já traz sobre a loja) e <b>emoções</b> (como se sente).','Precisa de um vestido. Deseja se sentir segura. Imagina que brechó é bagunçado. Está ansiosa com a festa.'],
['Supere a expectativa em um ponto','Você não precisa surpreender em tudo. Escolha <b>um</b> gesto inesperado e verdadeiro. O primeiro passo, claro, é entregar bem o básico.','Um bilhete escrito à mão com o cuidado de lavagem da peça.'],
['Pergunte com curiosidade','Boas perguntas mostram interesse: “para onde essa roupa vai?”, “como você quer se sentir com ela?”. As respostas valem mais do que qualquer roteiro.','“Como você quer se sentir na festa?” abre mais portas do que “qual é o seu tamanho?”.'],
['Encantar tem limite','Atenção é diferente de invasão. Use só o que a pessoa contou por vontade própria. Contato, foto e cadastro pedem <b>autorização</b>. E não anote dados de saúde, religião ou vida íntima.','“Posso te avisar quando chegar algo nesse estilo?” Só depois do “sim”.']],
a:[{k:'p',q:'Uma cliente procura roupa para uma formatura. Ligue a bússola ao que ela mostra.',i:[['Necessidade','Um vestido até sexta-feira'],['Desejo','Entrar na festa e se sentir linda'],['Expectativa pronta','Achar que upcycling não é roupa de festa'],['Emoção','Ansiedade por deixar para a última hora']],e:'Quem atende só a necessidade vende. Quem atende as quatro encanta.'}],f:'Disney Institute e Theodore Kinni, O Jeito Disney de Encantar os Clientes; Lei 13.709/2018 (LGPD). Conteúdo educativo independente, sem vínculo com a Disney'},
{t:'Quando algo dá errado',m:'Virada de jogo',h:['A peça era para hoje à noite',['São 17h. O cliente chega para buscar o ajuste da calça que vai usar no casamento da irmã, às 20h. A calça não está pronta. A anotação dizia “amanhã”.','Ele não grita. Fica pálido. “É hoje”, diz, quase sem voz.','Toda loja erra um dia. O que ninguém esquece é o que aconteceu nos dez minutos seguintes. É ali que se perde um cliente para sempre, ou se ganha um para a vida.'],'Um passo a passo para transformar um erro em confiança. Os dez minutos são seus.','Às 18h10, ele saiu com a calça pronta. No domingo, mandou uma foto da festa, por conta própria. A legenda dizia: “Deu certo por causa de vocês”.','O erro foi da loja. A lembrança será a solução.',[0,1],'Combine com a equipe: o que cada vendedora pode resolver sozinha, sem pedir autorização?'],c:[
['Cinco passos para recuperar','O Disney Institute ensina um roteiro conhecido pela sigla <b>HEARD</b>: <b>ouvir</b>, <b>ter empatia</b>, <b>pedir desculpas</b>, <b>resolver</b> e <b>descobrir a causa</b>. A ordem é importante: ninguém escuta a solução antes de se sentir ouvido.','Pular direto para “vou ver o que dá para fazer” parece pressa de se livrar da pessoa.'],
['Desculpa de verdade','Assuma em nome da loja, sem culpar a colega, a costura ou o sistema. Para o cliente, vocês são um só time.','Em vez de “foi a menina da manhã que anotou errado”, diga “a gente errou, e eu vou cuidar disso agora”.'],
['Resolva e avise','Diga o que vai fazer, em quanto tempo e quem é o responsável. Silêncio aumenta a ansiedade. Se demorar, volte com notícia, mesmo que pequena.','“A costura está com ela agora. Em vinte minutos eu te atualizo. Aceita uma água?”'],
['Descubra a causa','Depois que o cliente saiu bem, a equipe pergunta: por que aconteceu? Como evitar? Erro que ensina uma vez é investimento. Erro repetido é descuido.','A data passou a ser escrita com o dia da semana e confirmada em voz alta.']],
a:[{k:'d',q:'<b>Parte 1.</b> A calça não está pronta. O casamento é às 20h. O que você diz primeiro?',o:[['“Aqui está anotado para amanhã.”',0,'Ele se sentiu acusado. Agora são dois problemas.'],['“Nossa, é hoje! Sinto muito, a gente errou. Vou resolver isso com você agora.”',1,'Ele respirou. Sentiu que havia alguém do lado dele.'],['“A moça que anotou não está.”',0,'Ele não quer saber de quem é a culpa. Quer a calça.']]},{k:'d',q:'<b>Parte 2.</b> A costura consegue terminar em 40 minutos. E agora?',o:[['Peço que ele volte depois e continuo atendendo.',0,'Ele foi embora sem saber se podia confiar. Quase comprou outra calça.'],['Digo o prazo, ofereço um lugar para esperar, atualizo no meio do caminho e confiro o ajuste no corpo.',1,'Às 18h10 estava perfeito. Depois, a equipe mudou o jeito de anotar as datas.'],['Dou um desconto e digo que não há o que fazer.',0,'Desconto não vai ao casamento.']]}],f:'Disney Institute, roteiro HEARD de recuperação de serviço. Conteúdo educativo independente, sem vínculo com a Disney'}],
P:[['Nas cinco chaves, o que vem primeiro?',['Eficiência','Segurança','Espetáculo','Cortesia'],1,0],['Reclamar da escala perto do cliente é:',['Assunto de bastidor no lugar errado','Sinceridade','Parte da cortesia','Um jeito de criar intimidade'],0,1],['O que mais encanta?',['Brinde caro','Falar muito','Atenção verdadeira a um detalhe','Desconto em tudo'],2,2],['Quando a loja erra, comece por:',['Explicar o sistema','Dizer quem errou','Oferecer desconto','Ouvir e mostrar empatia'],3,3],['Para guardar o contato do cliente, é preciso:',['Só anotar','Ter a autorização dele','Que ele compre muito','Pedir à colega'],1,2]],
G:['Segurança, cortesia, inclusão, espetáculo, eficiência.','Viu, arrumou.','Reclamação da equipe fica nos bastidores.','Lembre um detalhe que o cliente contou.','Errou? Ouça, acolha, peça desculpas, resolva e descubra a causa.']};
CURSOS['vd-conflito']={ft:'tecidos',prog:TV,n:'Gestão de conflitos',p:'vendedoras',ic:'FaHandshake',cor:'#713127',d:'Baixar a temperatura, encontrar o interesse de cada lado e chegar a um acordo justo.',F:[
{t:'Como nasce um conflito',m:'Faro fino',h:['Tudo começou por causa de um cabide',['Leda gostava dos cabides virados para a direita. Joice virava para a esquerda. Ninguém falou nada. Só que Leda desvirava, e Joice percebia.','Em uma semana, elas pararam de tomar café juntas. Em duas, uma delas ficou sabendo de uma folga pelo mural. Em três, discutiram na frente de um cliente. Por causa de uma sacola.','Não era a sacola. Nem o cabide. Era uma pilha de coisas pequenas que ninguém quis dizer. Conflito raramente explode de repente. Ele avisa, e a gente finge que não ouviu.'],'O que é conflito, por que ele cresce e em que momento é mais fácil resolver.','Leda e Joice levaram três semanas para ter uma conversa de quatro minutos. Descobriram que cada uma tinha aprendido um padrão, em lojas diferentes. Escolheram um só e voltaram ao café.','O conflito pequeno custa uma conversa. O grande custa uma relação.',[0],'Pense em um incômodo que já dura mais de uma semana. Marque a conversa ainda nesta.'],c:[
['Conflito não é briga','Conflito é quando necessidades, ideias ou interesses parecem não caber juntos. Ele é natural. A <b>briga</b> é um dos jeitos ruins de lidar com ele. Bem cuidado, o conflito melhora processos e aproxima pessoas.','Duas ideias para a vitrine podem virar disputa. Ou uma vitrine melhor.'],
['A escada do conflito','Ele costuma subir em degraus: <b>incômodo</b>, <b>silêncio</b>, <b>fofoca e lados</b>, <b>ataque</b>, <b>rompimento</b>. Quanto mais baixo o degrau, mais fácil descer.','Se você já está contando para uma terceira pessoa, está no terceiro degrau.'],
['O assunto e a relação','Pergunte: estamos discutindo <b>o quê</b> (tarefa, regra, venda) ou <b>quem</b> (caráter, intenção)? Quando o “quem” entra, o “o quê” se perde.','“Vamos falar da reposição” resolve. “Você é desleixada” machuca.'],
['As causas de sempre na loja','Boa parte dos conflitos nasce de quatro pontos: <b>combinado que não existe</b>, <b>tarefa sem dono</b>, <b>informação que não chegou</b> e <b>cansaço</b>. Antes de culpar a pessoa, procure a causa.','“Quem fecha o caixa no sábado?” Se ninguém sabe, a briga já está marcada.']],
a:[{k:'o',q:'Coloque os degraus do conflito na ordem em que costumam aparecer.',i:['Um incômodo pequeno que ninguém comenta','As pessoas param de se falar','A história é contada a outros, e surgem lados','Discussão na frente de todos'],e:'Quem percebe no primeiro degrau quase nunca chega ao último.'}],f:'Friedrich Glasl, modelo de escalada de conflitos (versão simplificada para este treinamento)'},
{t:'Cinco jeitos de lidar',m:'Caixa de ferramentas',h:['Ela sempre cedia. Até o dia em que pediu demissão',['Tina era conhecida por ser fácil de conviver. Trocava a folga, ficava até mais tarde, aceitava o pior horário. “Por mim, tudo bem.”','Um dia, entregou a carta de demissão. Todos ficaram surpresos: “Mas ela nunca reclamou de nada!”.','Era exatamente esse o problema. Ceder era o único jeito que ela conhecia de lidar com conflito. Quem só tem um martelo bate em tudo. Quem só sabe ceder se apaga.'],'Quais são os cinco estilos de lidar com conflitos e quando cada um funciona melhor.','Antes de sair, Tina teve uma conversa franca com a gerente e disse, pela primeira vez, o que precisava. Fizeram um rodízio de horários. A carta foi rasgada.','Não existe estilo certo. Existe a escolha certa para a hora.',[0],'Descubra qual é o seu estilo automático. No próximo conflito, teste outro.'],c:[
['Dois eixos, cinco estilos','Kenneth Thomas e Ralph Kilmann observaram duas forças: o quanto você defende <b>o que você precisa</b> e o quanto cuida <b>do que o outro precisa</b>. Da combinação das duas, surgem cinco estilos.','Nenhum é bom ou ruim por si só. O problema é usar sempre o mesmo.'],
['Competir e ceder','<b>Competir</b> é sustentar a sua posição. Serve para segurança, lei e regra que não se negocia. <b>Ceder</b> é abrir mão. Serve quando o assunto importa mais para o outro ou quando você percebe que errou.','“Escada quebrada ninguém usa” é competir na hora certa.'],
['Evitar e dividir','<b>Evitar</b> é adiar ou deixar passar. Serve quando o assunto é pequeno ou quando os ânimos estão quentes demais. <b>Dividir a diferença</b> é cada um abrir mão de um pouco. Serve quando o tempo é curto.','“Vamos falar depois que a loja esvaziar” é evitar com inteligência.'],
['Colaborar','<b>Colaborar</b> é procurar uma saída que atenda aos dois. Dá mais trabalho e leva mais tempo. Vale para assuntos importantes e para relações que vão continuar.','“Você precisa sair cedo na quinta. Eu preciso do sábado. E se a gente trocar?”']],
a:[{k:'p',q:'Ligue a situação ao estilo mais indicado.',i:[['Alguém quer usar a escada quebrada','Competir: segurança não se negocia'],['A colega prefere outra música, e para você tanto faz','Ceder'],['A discussão esquentou no meio do salão lotado','Evitar agora e conversar depois'],['A escala do mês inteiro precisa funcionar para as duas','Colaborar']],e:'O estilo muda com o assunto, o tempo e a importância da relação.'}],f:'Kenneth Thomas e Ralph Kilmann, modelo de estilos de gestão de conflitos'},
{t:'Quando o cliente está alterado',m:'Voz que acalma',h:['Ele bateu a peça no balcão',['O barulho fez a loja inteira virar. “Lavei uma vez e olha isto aqui! Quero o meu dinheiro agora!” A peça tinha desbotado. O volume da voz era de quem já chegou esperando uma briga.','Três pares de olhos procuraram a vendedora. Ela sentiu a vontade de falar mais alto. E fez o contrário: baixou o tom, saiu de trás do balcão e ficou ao lado dele, e não de frente.','Uma pessoa alterada procura um adversário. Se não encontra, a força da briga perde o apoio.'],'Como baixar a temperatura, o que a lei garante ao cliente e quando você deve parar e pedir ajuda.','“Me mostra onde aconteceu.” Ele mostrou. Falou por dois minutos. No terceiro, a voz já era normal. A gerente explicou as opções, e ele saiu com um protocolo e um prazo.','Quem baixa a voz primeiro conduz a conversa.',[0],'Leia a política de troca da loja e explique para uma colega em 30 segundos. Se travar, tire a dúvida com a gerente.'],c:[
['Cinco movimentos que acalmam','<b>1.</b> Leve para um lugar mais reservado. <b>2.</b> Fale mais baixo e mais devagar. <b>3.</b> Deixe a pessoa terminar. <b>4.</b> Repita o que entendeu. <b>5.</b> Diga o próximo passo.','“Vamos ver isso aqui do lado, com calma? Quero entender direitinho.”'],
['Frases que apagam e frases que acendem','<b>Evite:</b> “calma”, “é a norma”, “o senhor não entendeu”, “não posso fazer nada”. <b>Prefira:</b> “entendi”, “vamos ver juntos”, “o que eu posso fazer é…”.','Ninguém na história se acalmou ao ouvir “calma!”.'],
['O que diz o Código de Defesa do Consumidor','<b>Com defeito:</b> a loja responde, e em regra há até <b>30 dias</b> para resolver. Se não resolver, o cliente escolhe entre troca, dinheiro de volta ou abatimento (art. 18). <b>Sem defeito, na loja física:</b> a troca não é obrigação legal, depende da política da loja, e o que foi prometido deve ser cumprido. <b>Compra pela internet ou por telefone:</b> há 7 dias para desistir (art. 49).','Na dúvida, não invente regra. Chame a gerente.'],
['O seu limite','Cliente irritado com o problema é uma coisa. Ofensa, ameaça, discriminação ou contato físico é outra. Nesse caso, afaste-se, chame a liderança e, em perigo imediato, ligue <b>190</b>. Depois, registre e procure o RH.','A sua segurança vem antes da venda, da troca e da educação.']],
a:[{k:'d',q:'O cliente grita que a peça desbotou e exige o dinheiro na hora. O que você faz?',o:[['Digo “calma, senhor, é a norma da loja”.',0,'Ele subiu o tom. Agora a briga é com você e com a norma.'],['Falo que ele deve ter lavado errado.',0,'Mesmo que fosse verdade, dito assim soa como acusação.'],['Convido para um lugar reservado, ouço, repito o que entendi e chamo a gerente para explicar as opções.',1,'Ele se sentiu levado a sério. O caso seguiu com registro e prazo.']]}],f:'Lei 8.078/1990 (Código de Defesa do Consumidor), arts. 18, 26, 30 e 49'},
{t:'Do problema ao acordo',m:'Ponte pronta',h:['Duas pessoas, um sábado',['As duas precisavam da folga no mesmo sábado. Uma tinha o aniversário da filha. A outra, uma prova da faculdade. A gerente disse: “Resolvam entre vocês”.','A primeira conversa durou um minuto. “Eu pedi antes.” “Mas eu preciso mais.” Cada uma saiu com a certeza de que a outra era egoísta.','Elas estavam disputando a <b>posição</b>: a folga. Ninguém tinha perguntado sobre o <b>interesse</b>: a que horas era a festa? E a prova?'],'Como passar da disputa ao acordo, em quatro etapas. Você conduz a segunda conversa.','A prova era de manhã. A festa, às quatro da tarde. Uma cobriu a manhã, a outra cobriu a tarde. As duas estavam certas o tempo todo. Só estavam respondendo à pergunta errada.','Pergunte “para quê” antes de discutir “quem”.',[0,1],'Em um impasse desta semana, faça a pergunta: “o que é mais importante para você nisso?”.'],c:[
['Posição e interesse','<b>Posição</b> é o que a pessoa diz que quer. <b>Interesse</b> é o motivo por trás. Posições costumam bater de frente. Interesses, muitas vezes, se encaixam.','Posição: “quero o sábado”. Interesse: “quero estar na prova às 9h”.'],
['As quatro etapas','<b>1. Ouvir</b> os dois lados. <b>2. Descobrir</b> o interesse de cada um. <b>3. Criar opções</b>, sem julgar logo. <b>4. Combinar</b> quem faz o quê e até quando.','Só passe para a etapa seguinte quando as duas pessoas concordarem que foram ouvidas.'],
['Use um critério justo','Quando não dá para atender a todos, escolha um critério que as duas partes aceitem: rodízio, ordem do pedido, sorteio ou regra da loja. O critério vem <b>antes</b> da decisão.','“Quem folgou no último feriado cobre este” evita a sensação de favorecimento.'],
['Acordo que dura','Bom acordo é claro, possível e revisado. Escreva em uma frase e marque o dia de conferir. Se não resolver entre vocês, peça ajuda à liderança <b>juntas</b>.','“Você cobre das 10h às 14h, eu das 14h às 20h. Na segunda, a gente vê se funcionou.”']],
a:[{k:'d',q:'<b>Parte 1.</b> As duas continuam firmes: “eu preciso do sábado”. Que pergunta abre o caminho?',o:[['“Quem pediu primeiro?”',0,'A disputa continuou, agora sobre a data do pedido.'],['“O que cada uma tem no sábado, e em que horário?”',1,'Apareceu a informação que faltava: os horários não batiam.'],['“Quem tem mais tempo de casa?”',0,'Uma ganhou. A outra passou a semana magoada.']]},{k:'o',q:'<b>Parte 2.</b> Agora coloque a conversa na ordem.',i:['Ouvir as duas, sem interromper','Descobrir o que é importante para cada uma','Levantar opções de divisão do dia','Combinar os horários e avisar a gerente'],e:'Ouvir, descobrir, criar e combinar.'}],f:'Roger Fisher, William Ury e Bruce Patton, Como Chegar ao Sim'}],
P:[['O melhor momento para tratar um conflito é:',['Quando ele explode','Ainda no incômodo','Depois das férias','Nunca'],1,0],['Alguém quer usar a escada quebrada. O estilo indicado é:',['Ceder','Dividir a diferença','Competir, pois é segurança','Evitar'],2,1],['Com o cliente alterado, você:',['Fala mais baixo e ouve até o fim','Fala mais alto','Diz “calma”','Vira as costas'],0,2],['“Quero o sábado” é uma:',['Regra','Ofensa','Solução','Posição'],3,3],['Peça com defeito, em regra:',['Não tem solução','A loja tem até 30 dias para resolver','Só troca com etiqueta','O problema é do fabricante'],1,2]],
G:['Converse no primeiro degrau.','Fale do assunto, e não da pessoa.','Baixe a voz e saia de trás do balcão.','Pergunte: o que é importante para você nisso?','Ofensa ou ameaça: afaste-se e chame ajuda.']};

CURSOS['vd-excel']={ft:'preto',prog:TV,n:'Excel básico e intermediário',p:'vendedoras',ic:'FaTable',cor:'#acb586',d:'Da primeira célula à tabela dinâmica, com vídeo e prática em exemplos de loja.',F:[
{t:'Primeiros passos na planilha',m:'Primeira célula',h:['O caderno da dona Alba',['Dona Alba anotava as vendas em um caderno de capa azul. Letra bonita, tudo certo. Quando a gerente perguntou “quanto vendemos de saia em março?”, ela pegou a calculadora e um café.','Quarenta minutos depois, tinha a resposta. E a gerente fez a segunda pergunta: “E em abril?”.','Naquela tarde, a neta abriu uma planilha e disse: “Vó, é o mesmo caderno. Só que este faz as contas sozinho”.'],'Como a planilha é organizada e como montar uma lista que o Excel entende.','Dona Alba levou uma tarde para passar março a limpo. Quando perguntaram por abril, ela filtrou a coluna, sorriu e respondeu antes de o café passar.','A planilha é um caderno que sabe fazer conta.',[0],'Monte uma lista com as suas vendas de hoje: data, produto, quantidade e valor.'],c:[
['Linha, coluna e célula','As <b>colunas</b> têm letras (A, B, C). As <b>linhas</b> têm números (1, 2, 3). O encontro das duas é a <b>célula</b>, e o nome dela é o endereço: <b>B3</b> é a coluna B, linha 3.','Igual a batalha naval: letra e número.'],
['Uma lista bem feita','Primeira linha com os <b>títulos</b>. Depois, <b>uma venda por linha</b> e <b>um tipo de informação por coluna</b>. Sem linha em branco no meio e sem juntar células. Essa regra simples faz tudo o que vem depois funcionar.','Colunas: Data | Produto | Quantidade | Valor. Nada de “2 saias 180” em uma célula só.'],
['Número é número','Digite só o valor (<b>90</b>) e use o formato <b>Moeda</b> para mostrar R$. Se você escreve “90 reais”, o Excel entende como texto e não soma. O mesmo vale para a data: use sempre 05/03/2027.','Truque: por padrão, o número fica à direita da célula, e o texto fica à esquerda.'],
['Classificar, filtrar e salvar','Em <b>Dados</b>, você classifica (do maior para o menor, de A a Z) e usa o <b>Filtro</b> para ver só o que interessa. Atalhos que ajudam: <b>Ctrl+S</b> salva, <b>Ctrl+Z</b> desfaz e <b>Ctrl+C</b> e <b>Ctrl+V</b> copiam e colam.','Filtre a coluna Produto por “Saia” e veja só as saias.']],
a:[{k:'x',q:'Em qual célula está o valor da <b>saia</b>? Escreva o endereço (letra e número).',t:[['Produto','Quantidade','Valor'],['Jaqueta','1','R$ 250'],['Saia','2','R$ 180'],['Bolsa','1','R$ 95']],r:['C3'],dica:'Procure a coluna do Valor (letra no alto) e a linha da Saia (número ao lado).',e:'C3: coluna C, linha 3. Você já sabe se localizar em qualquer planilha.'}],f:'Suporte da Microsoft, ajuda e aprendizado do Excel'},
{t:'Contas que se fazem sozinhas',m:'Calculadora aposentada',h:['A meta estava batida. Ninguém sabia',['Era dia 28. A equipe corria, cansada, achando que faltava muito para a meta. A calculadora mostrava um número. O papel da parede mostrava outro.','Foi quando Lina digitou uma linha na planilha: <b>=SOMA</b>, um parêntese, as células do mês, outro parêntese. Enter.','O número apareceu. A meta tinha sido batida no dia 26. Durante dois dias, a loja inteira se preocupou com um problema que já não existia.'],'Como somar, tirar média e calcular porcentagem, com fórmulas que se atualizam sozinhas.','Lina deixou a conta pronta em uma célula, em letras grandes. A partir dali, bastava digitar a venda do dia. A resposta estava sempre lá.','Fórmula é conta que você faz uma vez só.',[0,1],'Some as vendas da sua semana e calcule quantos por cento da meta você já alcançou.'],c:[
['Toda fórmula começa com =','O sinal de <b>igual</b> avisa ao Excel que é uma conta. Use <b>+</b>, <b>-</b>, <b>*</b> (vezes) e <b>/</b> (dividido). Prefira o endereço da célula ao número digitado: se o valor mudar, o resultado muda junto.','<b>=B2*C2</b> multiplica a quantidade pelo preço.'],
['SOMA e MÉDIA','<b>=SOMA(C2:C5)</b> soma da C2 até a C5. Os dois-pontos querem dizer “até”. <b>=MÉDIA(C2:C5)</b> calcula a média. <b>=MÁXIMO</b> e <b>=MÍNIMO</b> mostram o maior e o menor valor.','Vendas do dia na coluna C? <b>=SOMA(C2:C32)</b> dá o mês.'],
['Porcentagem sem medo','Para saber quanto da meta você fez: <b>=vendido/meta</b> e formate como <b>%</b>. Para dar 10% de desconto: <b>=B2*0,9</b>, ou <b>=B2*(1-10%)</b>.','Vendeu 8.000 de uma meta de 10.000: 8.000 ÷ 10.000 = 80%.'],
['Arraste e trave','Puxe o <b>quadradinho</b> no canto da célula para copiar a fórmula para baixo. As linhas mudam sozinhas. Se uma célula <b>não</b> pode mudar, como a meta, trave com cifrão: <b>$E$1</b>. O atalho é a tecla F4.','<b>=C2/$E$1</b> compara cada dia com a mesma meta.']],
a:[{k:'x',q:'Escreva a fórmula que <b>soma</b> as vendas da semana (células B2 até B5).',t:[['Dia','Venda'],['Segunda','300'],['Terça','450'],['Quarta','250'],['Quinta','600'],['Total','?']],r:['=SOMA(B2:B5)','=B2+B3+B4+B5','=SOMA(B2;B3;B4;B5)'],v:'1.600',alvo:[5,1],dica:'Comece com =, depois SOMA, e entre parênteses a primeira e a última célula, separadas por dois-pontos.',e:'R$ 1.600 na semana. Mude qualquer dia, e o total se corrige sozinho.'},{k:'x',q:'A meta está em <b>B2</b> e o vendido em <b>B1</b>. Escreva a fórmula do <b>percentual da meta</b>.',t:[['Vendido','8000'],['Meta','10000'],['% da meta','?']],r:['=B1/B2','=B1/B2*100','=SOMA(B1/B2)'],v:'80%',alvo:[2,1],dica:'É uma divisão: o que foi vendido dividido pela meta. Comece com =.',e:'80% da meta. Depois é só formatar a célula como porcentagem.'}],f:'Suporte da Microsoft, funções SOMA, MÉDIA e referências de célula'},
{t:'Funções que decidem',m:'Fórmula esperta',h:['“Quais vendedoras bateram a meta?”',['A pergunta veio na sexta, às 17h40. Eram doze pessoas, quatro semanas e uma lista comprida. Miriam respirou fundo e começou a marcar com caneta amarela.','Na metade, o telefone tocou, e ela perdeu a linha. Começou de novo.','Uma colega puxou a cadeira: “Deixa o Excel decidir por você”. Digitou uma fórmula na primeira linha, arrastou até a última e, em segundos, apareceram os “Sim” e os “Não”. Às 17h45, estavam de saída.'],'Como usar SE, SOMASE, CONT.SE e PROCV em situações reais da loja.','Miriam guardou a caneta amarela. Na sexta seguinte, a resposta já estava pronta quando a pergunta chegou.','Se a decisão tem regra, a planilha decide.',[0,1],'Na sua lista de vendas, crie uma coluna “Bateu a meta?” usando a função SE.'],c:[
['SE: a planilha escolhe','<b>=SE(condição; se for verdade; se for falso)</b>. A condição é uma pergunta de sim ou não. Texto vai sempre entre aspas.','<b>=SE(B2>=5000;"Sim";"Não")</b>: vendeu 5.000 ou mais? Sim ou não.'],
['SOMASE e CONT.SE','<b>SOMASE</b> soma só o que atende a um critério: <b>=SOMASE(A2:A50;"Saia";C2:C50)</b>. <b>CONT.SE</b> conta quantas vezes aparece: <b>=CONT.SE(A2:A50;"Saia")</b>.','Quanto a loja vendeu de saia? E quantas vendas de saia foram feitas? Uma função para cada pergunta.'],
['PROCV: procura na lista','<b>=PROCV(o que procuro; onde; número da coluna; FALSO)</b>. Ele procura na <b>primeira coluna</b> da tabela e traz a informação da coluna que você indicar. O FALSO pede o valor exato.','Digite o código da peça, e o preço aparece: <b>=PROCV(E2;A2:C50;3;FALSO)</b>.'],
['Quando dá erro','<b>#N/D</b>: não encontrou. Confira a grafia e os espaços. <b>#NOME?</b>: nome da função errado ou texto sem aspas. <b>#DIV/0!</b>: divisão por zero ou por célula vazia. <b>####</b>: a coluna está estreita. Erro é pista, não bronca.','Apareceu ####? Dê dois cliques na divisa da coluna.']],
a:[{k:'x',q:'Escreva a fórmula para a célula <b>C2</b>: se a venda em <b>B2</b> for maior ou igual a 5000, mostre <b>Sim</b>. Se não for, mostre <b>Não</b>.',t:[['Vendedora','Venda','Bateu?'],['Ana','5200','?'],['Bia','4100','Não'],['Caio','6000','Sim']],r:['=SE(B2>=5000;"Sim";"Não")','=SE(B2>=5000;"Sim";"Nao")','=SE(B2<5000;"Não";"Sim")','=SE(B2<5000;"Nao";"Sim")'],v:'Sim',alvo:[1,2],dica:'Modelo: =SE(condição;"Sim";"Não"). A condição é B2>=5000.',e:'5.200 é maior que 5.000: Sim. Arraste para baixo, e o time inteiro está avaliado.'},{k:'p',q:'Qual função responde a cada pergunta?',i:[['Quanto vendemos só de bolsas?','SOMASE'],['Quantas vendas de bolsa fizemos?','CONT.SE'],['Qual é o preço da peça de código 104?','PROCV'],['Esta vendedora bateu a meta?','SE']],e:'Comece pela pergunta. A função certa aparece.'}],f:'Suporte da Microsoft, funções SE, SOMASE, CONT.SE e PROCV'},
{t:'Tabela dinâmica e gráfico',m:'Painel aberto',h:['Mil e duzentas linhas e uma reunião em dez minutos',['A planilha do trimestre tinha 1.200 vendas. A reunião começava às 10h. Eram 9h50, e a gerente perguntou: “Qual produto vendeu mais em cada loja?”.','Dez minutos. Mil e duzentas linhas. Três lojas. Vânia abriu a planilha, foi em Inserir, clicou em Tabela Dinâmica e arrastou três nomes.','Às 9h53, a resposta estava na tela. Às 9h55, virou gráfico. E sobrou tempo para buscar água.'],'Como resumir centenas de linhas em segundos e escolher o gráfico certo.','Na reunião, ninguém perguntou como ela tinha feito. Perguntaram o que ela achava. É isso que muda quando o número fica pronto rápido: sobra tempo para pensar.','Quem domina o resumo participa da decisão.',[0,1],'Com a sua lista de vendas, crie uma tabela dinâmica que mostre o total por produto.'],c:[
['O que ela faz','A <b>tabela dinâmica</b> pega uma lista comprida e monta um resumo: total por produto, por loja, por mês ou por pessoa. Ela não altera os seus dados. Se errar, é só arrastar de novo.','1.200 linhas viram uma tabela com 8.'],
['Montando em quatro passos','<b>1.</b> Clique em qualquer célula da lista. <b>2.</b> Vá em <b>Inserir</b>, <b>Tabela Dinâmica</b> e confirme. <b>3.</b> Arraste os campos: <b>Linhas</b> (o que listar), <b>Colunas</b> (como comparar), <b>Valores</b> (o que somar). <b>4.</b> Se quiser, use <b>Filtros</b>.','Produto em Linhas, Loja em Colunas, Valor em Valores. Pronto.'],
['Mudou a lista? Atualize','A tabela dinâmica não se atualiza sozinha. Clique nela com o botão direito e escolha <b>Atualizar</b>. E lembre: lista com título em todas as colunas e sem linha vazia no meio.','Digitou a venda e ela não apareceu? Faltou atualizar.'],
['O gráfico certo','<b>Colunas</b> ou <b>barras</b> comparam itens. <b>Linha</b> mostra a evolução no tempo. <b>Pizza</b> serve para poucas partes de um todo. Dê um título que diga a conclusão. E, se a planilha tiver dados de clientes, proteja e não compartilhe fora do trabalho.','Título fraco: “Vendas”. Título forte: “Saias lideram as vendas em março”.']],
a:[{k:'p',q:'Você quer o <b>total vendido de cada produto, em cada loja</b>. Onde vai cada campo?',i:[['Produto','Linhas'],['Loja','Colunas'],['Valor da venda','Valores'],['Mês, para ver só março','Filtros']],e:'Com quatro movimentos, você responde à pergunta da reunião.'},{k:'c',q:'Qual gráfico conta melhor essa história?',g:['Colunas','Linha','Pizza'],i:[['Comparar a venda de cinco produtos',0],['Ver a evolução de janeiro a dezembro',1],['Mostrar a parte de cada loja no total, com três lojas',2],['Comparar três vendedoras no mês',0],['Acompanhar o fluxo de clientes dia a dia',1]],e:'Comparar é coluna, tempo é linha, partes de um todo é pizza.'}],f:'Suporte da Microsoft, Tabela Dinâmica e gráficos; Lei 13.709/2018 (LGPD)'}],
P:[['Em uma boa lista, cada linha tem:',['Várias vendas','Uma venda','Só o total','Um título'],1,0],['=SOMA(B2:B10) soma:',['Só B2 e B10','A coluna inteira','De B2 até B10','Dez vezes B2'],2,1],['Para somar só as vendas de “Saia”, use:',['SOMASE','MÉDIA','PROCV','MÁXIMO'],0,2],['Para resumir mil linhas por produto e loja, use:',['Calculadora','Filtro manual','Função SE','Tabela dinâmica'],3,3],['Para travar uma célula na fórmula, use:',['Aspas','Cifrão, como em $E$1','Asterisco','Parênteses'],1,1]],
G:['Uma venda por linha, um dado por coluna.','Toda fórmula começa com =.','=SOMA(B2:B10), =MÉDIA(B2:B10).','=SE(condição;"Sim";"Não").','Lista grande? Inserir, Tabela Dinâmica.']};

CURSOS['vd-cx']={ft:'palma',prog:TV,n:'Customer Experience',p:'vendedoras',ic:'FaRoute',cor:'#b99678',d:'A experiência do cliente do primeiro contato ao retorno, e o seu papel em cada etapa.',F:[
{t:'Atendimento é parte, experiência é tudo',m:'Visão completa',h:['O atendimento foi nota dez. Ela não voltou',['Zélia foi atendida com carinho. A vendedora foi ótima. A peça era linda. Na pesquisa, ela deu nota dez para o atendimento.','Só que a mensagem que ela mandou no dia anterior nunca foi respondida. O provador não tinha gancho para a bolsa. E, na hora de pagar, a máquina caiu duas vezes.','Quando a amiga perguntou “gostou de lá?”, ela pensou um pouco: “A moça é um amor. Mas é complicado comprar lá”. Uma boa vendedora não consegue, sozinha, salvar uma experiência ruim. Mas pode ser a primeira a enxergar o que atrapalha.'],'O que é Customer Experience e como cada pequeno contato forma a opinião do cliente.','A vendedora percebeu a careta de Zélia no provador. Falou com a gerente, e o gancho custou menos do que um café. Ninguém ligou para agradecer. As pessoas só começaram a ficar mais tempo provando.','O cliente não compra só a peça. Compra o caminho até ela.',[0],'Percorra a loja como cliente, da porta ao pagamento, e anote três pequenos incômodos.'],c:[
['O que é CX','<b>Customer Experience</b> é a experiência do cliente: a impressão que ele forma ao somar <b>todos</b> os contatos com a marca. Rede social, vitrine, recepção, provador, pagamento, embalagem, troca. O atendimento é uma parte importante, e não a única.','Atendimento é a conversa. Experiência é a visita inteira, mais o antes e o depois.'],
['Momentos da verdade','Jan Carlzon, que dirigiu a companhia aérea SAS, chamou de <b>momento da verdade</b> cada contato em que o cliente forma uma opinião. São curtos, muitos e quase sempre dependem de quem está na linha de frente.','O “já te atendo” dito com o olhar é um momento da verdade de dois segundos.'],
['Três camadas','Uma boa experiência é <b>útil</b> (resolve o que a pessoa precisa), <b>fácil</b> (sem esforço) e <b>agradável</b> (faz bem). Comece por baixo: não adianta ser agradável se for difícil comprar.','Música perfeita não compensa quarenta minutos de fila.'],
['O pico e o fim','O psicólogo Daniel Kahneman mostrou que lembramos principalmente do <b>momento mais intenso</b> e do <b>final</b>. Cuide para que exista um ponto alto e para que a despedida seja boa.','Leve a pessoa até a porta e diga algo sobre a escolha dela. O fim também vende a volta.']],
a:[{k:'c',q:'O que cada situação faz com a experiência?',g:['Melhora','Atrapalha'],i:[['Mensagem respondida no mesmo dia',0],['Provador sem gancho nem espelho limpo',1],['Preço visível na peça',0],['Repetir a história para três pessoas diferentes',1],['Despedida com o nome do cliente',0]],e:'Nenhum desses pontos é a peça. Todos influenciam a compra.'}],f:'Jan Carlzon, A Hora da Verdade; Daniel Kahneman, estudos sobre a regra do pico e do fim'},
{t:'A jornada do cliente',m:'Mapa na mão',h:['Tudo começou às 22h, no sofá',['Para a loja, a cliente chegou às 14h de sábado. Para ela, a história tinha começado na quinta, às 22h, vendo uma foto da jaqueta no celular.','Na sexta, ela mandou mensagem perguntando o tamanho. No sábado, pegou dois ônibus. Quando entrou, disse: “Oi, vim ver a jaqueta da foto”. A vendedora respondeu: “Que foto?”.','Em um segundo, três dias de expectativa murcharam. Ninguém foi mal-educado. A loja é que não sabia em que capítulo da história a cliente estava.'],'Quais são as etapas da jornada e como fazer uma parte conversar com a outra.','A equipe passou a começar o dia vendo o que foi postado e quem perguntou. No sábado seguinte, alguém entrou e ouviu: “Você é a pessoa da jaqueta? Separei o seu tamanho”.','Quando o cliente entra, a história dele já está no meio.',[0],'Antes do turno, veja a última publicação da loja e as mensagens do dia anterior.'],c:[
['As cinco etapas','<b>Descobrir</b> (vê a marca), <b>considerar</b> (pesquisa e pergunta), <b>comprar</b> (escolhe e paga), <b>usar</b> (veste e cuida) e <b>voltar ou indicar</b>. Em cada uma, o cliente tem uma pergunta diferente.','Na etapa de usar, a pergunta é “como eu lavo isto?”.'],
['Pontos de contato','São os lugares em que a pessoa encontra a marca: rede social, mensagem, vitrine, vendedora, provador, caixa, sacola, troca. Um ponto fraco enfraquece os outros.','Uma sacola que rasga no caminho desfaz um ótimo atendimento.'],
['Ache o atrito','<b>Atrito</b> é tudo o que faz o cliente gastar esforço sem necessidade: esperar, repetir, procurar, adivinhar. Muitas vezes, tirar um atrito vale mais do que colocar um mimo.','Etiqueta de preço escondida é atrito. Colocar à vista é grátis.'],
['Canais que se falam','O cliente não separa “loja” e “internet”. Para ele, é tudo a mesma marca. Combine onde registrar pedidos, reservas e dúvidas, para que ninguém precise contar tudo de novo.','“Vi aqui que você perguntou do tamanho M. Já está separado.”']],
a:[{k:'p',q:'Ligue a etapa da jornada à pergunta do cliente.',i:[['Descobrir','“Que marca é essa?”'],['Considerar','“Tem o meu tamanho? Quanto custa?”'],['Comprar','“É fácil provar e pagar?”'],['Usar','“Como eu cuido desta peça?”'],['Voltar ou indicar','“Vale a pena contar para a minha amiga?”']],e:'Responder à pergunta certa, na etapa certa, é metade da experiência.'}],f:'Conceito de jornada do cliente, usado na área de Customer Experience; Jan Carlzon, A Hora da Verdade'},
{t:'Ouvir e medir',m:'Escuta com número',h:['O elogio que escondia um pedido',['No fim do mês, a equipe leu as avaliações. Muitas estrelas e um comentário parecido com outros quatro: “Amei a loja, só achei meio quente no provador”.','Alguém disse: “Olha, cinco estrelas!”. E passou para o próximo.','Cinco pessoas tinham avisado, com toda a gentileza, que o provador estava quente. Quase ninguém ouviu, porque o aviso veio embrulhado em elogio.'],'Como interpretar o NPS, aproveitar os comentários e transformar opinião em melhoria.','Um ventilador silencioso resolveu. No mês seguinte, alguém escreveu: “Fiquei um tempão provando roupa”. Era o mesmo provador.','A nota diz como foi. O comentário diz o que fazer.',[0],'Pergunte a três clientes: “O que faria a sua visita ser ainda melhor?”. Anote as palavras exatas.'],c:[
['NPS em um minuto','<b>Net Promoter Score</b> usa uma pergunta: “de 0 a 10, quanto você nos indicaria a um amigo?”. <b>9 e 10</b> são promotores, <b>7 e 8</b> são neutros, <b>0 a 6</b> são detratores. A conta é: <b>% de promotores menos % de detratores</b>.','Em 10 respostas, 6 promotores, 2 neutros e 2 detratores: 60 menos 20 = NPS 40.'],
['A pergunta depois da nota','O “<b>por quê?</b>” vale mais do que o número. Agrupe as respostas por assunto: provador, tamanho, preço, atendimento. O que se repete é prioridade.','Três comentários sobre tamanho dizem mais do que um sobre a cor da parede.'],
['Ouça sem formulário','A melhor pesquisa acontece no salão: perguntas repetidas, caretas, peças devolvidas, “vocês não têm…?”. Quem ouve isso todos os dias é <b>você</b>. Anote e leve para a reunião.','“Cinco pessoas pediram bolso esta semana” é informação valiosa para quem cria.'],
['Feche o ciclo','Agradeça, resolva e conte o que mudou. Nunca peça nota 10 nem prometa brinde pela nota: isso estraga a medida. O que você quer é a verdade.','“Você comentou do provador. Colocamos um ventilador, dá uma olhada!”']],
a:[{k:'x',q:'Em 10 respostas, houve <b>7 promotores</b>, <b>2 neutros</b> e <b>1 detrator</b>. Qual é o NPS? Digite só o número.',t:[['Grupo','Pessoas','%'],['Promotores (9 e 10)','7','70%'],['Neutros (7 e 8)','2','20%'],['Detratores (0 a 6)','1','10%']],r:['60','60%','+60'],dica:'Porcentagem de promotores menos porcentagem de detratores. Os neutros não entram na conta.',e:'70 menos 10 = 60. Agora, o mais importante: por que uma pessoa não indicaria a loja?'}],f:'Frederick Reichheld, The One Number You Need to Grow, Harvard Business Review (2003)'},
{t:'Fazer o cliente voltar',m:'Porta sempre aberta',h:['A mensagem que não vendia nada',['Dez dias depois da compra, Hilda recebeu uma mensagem da loja. Abriu esperando uma promoção. Estava escrito: “Oi, Hilda! Como foi a festa com o vestido? Se precisar de dica para lavar, me chama”.','Nenhum link. Nenhum preço. Nenhuma “última chance”.','Ela respondeu com uma foto. E perguntou, por conta própria: “Vocês têm alguma coisa para o frio?”.'],'Como cuidar do pós-venda, respeitar a privacidade e construir uma relação que dura. Termina com você em cena.','Hilda virou cliente de estação em estação. Não por causa da mensagem, mas pelo que ela dizia sem dizer: “a gente lembra de você, e não só do seu cartão”.','Vender é o começo da relação, não o fim.',[0,1],'Escolha três clientes que autorizaram contato e mande uma mensagem de cuidado, sem oferta.'],c:[
['O depois também é loja','Agradecer, explicar os cuidados com a peça e se colocar à disposição faz a pessoa se sentir segura com a escolha. O arrependimento diminui, e a confiança aumenta.','“Lave do avesso e seque à sombra. Assim ela te acompanha por muito tempo.”'],
['Autorização vem antes','A Lei Geral de Proteção de Dados (<b>LGPD</b>) exige cuidado com dados pessoais. Peça permissão para mandar mensagens, diga para que serve e pare quando a pessoa pedir. Use o canal da loja, e não o seu celular pessoal, salvo orientação da empresa.','“Posso te avisar quando chegar peça nova? Se não quiser mais, é só me dizer.”'],
['Mensagem que aproxima','Curta, pessoal e útil. Lembre algo da visita, ofereça ajuda e deixe a pessoa livre. Uma boa mensagem vale mais do que dez iguais para todo mundo.','“Chegou uma saia que combina com a sua jaqueta. Quer que eu mande foto?”'],
['O cliente que indica','Quem teve uma boa experiência conta para os outros, e ninguém vende melhor do que uma amiga. Não force a indicação. Mereça, facilite e agradeça.','“Que bom que você trouxe a sua irmã! Vou cuidar dela com o mesmo carinho.”']],
a:[{k:'d',q:'<b>Parte 1.</b> A cliente comprou para uma viagem e autorizou contato. Que mensagem você envia dez dias depois?',o:[['“Últimas horas! 20% em toda a loja, corre!”',0,'Ela não abriu. Era igual a todas as outras do celular.'],['“Oi! Como foi a viagem com o quimono? Se quiser dica para lavar, me chama.”',1,'Ela mandou uma foto na praia e perguntou por um vestido.'],['Mando todos os dias até ela responder.',0,'Ela bloqueou o número da loja.']]},{k:'d',q:'<b>Parte 2.</b> Ela responde: “Adorei! Mas prefiro não receber promoções, tá?”.',o:[['Continuo mandando, porque uma hora ela compra.',0,'Além de incomodar, desrespeita a vontade dela e a LGPD.'],['Agradeço, registro a preferência e digo que a loja está à disposição.',1,'Ela se sentiu respeitada. Um mês depois, apareceu com uma amiga.'],['Apago a conversa e não falo mais nada.',0,'Ficou sem resposta, e a preferência não foi registrada.']]}],f:'Lei 13.709/2018 (LGPD); Frederick Reichheld, estudos sobre lealdade de clientes'}],
P:[['Customer Experience é:',['Só o atendimento','A soma de todos os contatos com a marca','Um aplicativo','A pesquisa de satisfação'],1,0],['Atrito é:',['Briga com cliente','Desconto','Esforço desnecessário para o cliente','Falta de estoque'],2,1],['No NPS, quem dá nota 8 é:',['Neutro','Promotor','Detrator','Fã'],0,2],['Para enviar mensagem ao cliente, é preciso:',['Ter o número','Ser cliente antigo','Estar em promoção','Ter autorização'],3,3],['O cliente lembra principalmente:',['Do preço exato','Do momento mais intenso e do final','De cada minuto','Da cor da parede'],1,0]],
G:['Veja a loja com olhos de cliente.','Pergunte em que etapa da jornada a pessoa está.','Tire um atrito antes de colocar um mimo.','Depois da nota, pergunte por quê.','Só mande mensagem com autorização.']};
/* ===== TRILHA DE OPERADORES FISCAIS =====
   Base legal conferida em 30/12/2026: Decreto 13.012/2026 (arts. 21 e 64), Lei 14.967/2024, Lei 7.716/1989, Código Penal, CPP art. 301, STJ REsp 2.185.387 */
const TF='Trilha de Operadores Fiscais';
CURSOS['of-papel']={ft:'tecidos',prog:TF,n:'O papel do operador fiscal',p:'fiscais',ic:'FaClipboardCheck',cor:'#713127',d:'Prevenção de perdas, rotina, conferência e os limites da função.',F:[
{t:'Prevenir é o contrário de vigiar',m:'Olhar que previne',h:['A peça que sumiu sem ninguém levar',['Faltava uma jaqueta no inventário. Peça única, feita à mão. A primeira frase que se ouviu foi: “roubaram”. Todos olharam para a porta.','Adão, operador fiscal, olhou para o outro lado. Conferiu a nota de entrada, a arara do ateliê e a caixa de trocas. A jaqueta estava lá, sem etiqueta, esperando um conserto que ninguém tinha registrado.','Ninguém levou a peça. Ela se perdeu em um processo. Se Adão tivesse procurado um culpado, teria perdido a jaqueta e a confiança da equipe.'],'O que é perda, de onde ela vem e por que o seu trabalho começa muito antes da porta.','A jaqueta voltou para a arara, com etiqueta e registro. Adão criou uma caixa com nome para as peças em conserto. No inventário seguinte, não faltou nenhuma.','Antes de procurar quem, descubra onde.',[0],'Percorra a loja em dez minutos e anote três pontos em que uma peça poderia se perder.'],c:[
['O que é prevenção de perdas','É o conjunto de cuidados para que a mercadoria <b>chegue, fique registrada e seja vendida</b>. Perda é tudo o que sai do estoque sem virar venda: extravio, dano, erro de registro, troca mal feita e furto.','Uma peça manchada no provador também é perda. E dá para evitar.'],
['Nem toda perda é furto','As causas costumam ser quatro: <b>processo</b> (nota errada, etiqueta trocada), <b>dano</b> (peça rasgada, manchada), <b>erro de caixa ou de cadastro</b> e <b>furto</b>. Quem pensa só em furto deixa as outras três acontecerem.','Etiqueta trocada faz faltar uma peça e sobrar outra no mesmo dia.'],
['Na Muda, muitas peças são únicas','Na moda circular, não existe outra igual no estoque. Uma peça sem registro perde o preço, a história e o rastro. Por isso, <b>rastreabilidade</b> (saber de onde veio e onde está) é parte importante da função.','Achou peça sem etiqueta? Separe, identifique e avise. Não deixe para depois.'],
['Loja cuidada previne sozinha','Corredor visível, provador organizado, peça no lugar e equipe presente diminuem as oportunidades de perda. Cuidado aparente protege mais do que cara fechada.','Uma arara alta demais na frente do caixa esconde metade da loja.']],
a:[{k:'h',s:'loja',q:'Toque nos 5 pontos desta loja que facilitam a perda de mercadorias.',e:'Repare: nenhum deles era uma pessoa. Eram condições que você pode corrigir.'}],f:'Descrição da função de fiscal de loja da Oficina Muda; Decreto 13.012/2026, art. 64, § 4º'},
{t:'O que cabe e o que não cabe a você',m:'Limite claro',h:['“Você é o segurança daqui?”',['A pergunta veio de um cliente, e Edson quase respondeu que sim. Parecia elogio. Ele usava rádio, ficava perto da entrada e todos olhavam para ele quando algo acontecia.','Só que Edson não é segurança. Não fez o curso de vigilante, não tem autorização da Polícia Federal e não pode agir como se tivesse.','Saber disso não diminui a função. Ao contrário: protege Edson, protege o cliente e protege a empresa. Quem conhece o próprio limite trabalha com muito mais firmeza.'],'O que a regra de 2026 permite ao operador fiscal, o que é exclusivo do vigilante e por que isso importa.','“Não, eu cuido da loja e das peças. Posso te ajudar com alguma coisa?” O cliente sorriu e perguntou onde ficavam as saias. A resposta certa era também a mais simples.','Você cuida da loja. Não faz papel de polícia.',[0],'Leia com a gerência o procedimento da loja e tire uma dúvida sobre os limites da sua função.'],c:[
['O que você pode fazer','O Decreto 13.012/2026 diz que empregados próprios podem fazer atividades internas: <b>conferir estoque e exposição</b>, <b>fiscalizar rotinas</b>, <b>atender o cliente</b>, fazer <b>observação passiva</b> do ambiente e <b>acompanhar o monitoramento interno</b>.','Observação passiva é ver, registrar e comunicar. Sem intervir sobre as pessoas.'],
['O que é só do vigilante','A mesma regra diz que essa permissão deixa de valer se houver atividade própria de <b>vigilante</b>, como a proteção do patrimônio com ação de segurança. Vigilante precisa de curso, registro e empresa autorizada.','Deter, revistar, perseguir ou impedir a saída de alguém não é função sua.'],
['O que acontece se passar do limite','A empresa pode ser multada por segurança clandestina. E você pode responder por constrangimento, por acusação falsa ou por impedir alguém de sair. O risco é real para os dois lados.','“Foi para proteger a loja” não elimina a responsabilidade.'],
['A sua força está na prevenção','Você tem algo que ninguém mais tem: conhece a rotina, as peças e os pontos frágeis da loja. É aí que está o resultado. Uma perda evitada vale mais do que uma confusão na porta.','Trocar uma arara de lugar pode evitar mais perda do que um mês parado na entrada.']],
a:[{k:'c',q:'Cabe ao operador fiscal?',g:['Sim, é da função','Não, passa do limite'],i:[['Conferir a nota com as peças que chegaram',0],['Revistar a bolsa de um cliente',1],['Cumprimentar e oferecer ajuda',0],['Segurar alguém pelo braço na saída',1],['Avisar a gerência sobre um ponto cego da loja',0],['Correr atrás de uma pessoa na rua',1]],e:'Ver, cuidar, registrar e comunicar: sim. Agir sobre o corpo ou a liberdade de alguém: não.'}],f:'Lei 14.967/2024; Decreto 13.012/2026, arts. 21, § 2º, e 64, § 4º'},
{t:'Rotina que protege',m:'Rotina firme',h:['A caixa que chegou com uma peça a menos',['Eram 18 peças na nota. Na correria da manhã, Gil assinou o recebimento sem contar. À tarde, a equipe achou 17.','Começou a dúvida: faltou no galpão? Caiu no caminho? Sumiu na loja? Três setores trocaram mensagens o dia inteiro. Cada um tinha certeza de que o erro era do outro.','Contar 18 peças leva dois minutos. Descobrir onde uma peça se perdeu levou nove horas, e ninguém ficou bem com ninguém.'],'Como organizar o recebimento, as conferências e o fechamento para que a dúvida não apareça.','Gil passou a contar antes de assinar e a anotar a diferença na própria nota, com foto. Na semana seguinte, faltou uma peça de novo. O galpão achou em quinze minutos.','Dois minutos na entrada economizam um dia de discussão.',[0],'No próximo recebimento, conte tudo antes de assinar, mesmo com pressa.'],c:[
['Recebimento: conte antes de assinar','Confira <b>volumes</b>, <b>nota</b>, <b>quantidade</b>, <b>etiqueta</b> e <b>estado</b> da peça. Se houver diferença, anote na nota, fotografe e avise na hora.','Assinar sem contar é dizer “está tudo certo” sem saber.'],
['Conferência cíclica','Em vez de contar a loja inteira de uma vez, conte <b>um pedaço por dia</b>. O erro aparece cedo, enquanto alguém ainda lembra do que aconteceu.','Segunda, saias. Terça, jaquetas. Quarta, bolsas.'],
['Inventário sem susto','Antes de contar: arrume, etiquete e registre as trocas pendentes. Durante: conte em dupla, um conta e o outro anota. Depois: reconte só o que deu diferença.','A maior parte das diferenças se resolve antes de o inventário começar.'],
['Quebra: o número que ensina','<b>Quebra</b> é a diferença entre o que o sistema mostra e o que existe. A conta mais comum é: <b>valor perdido ÷ valor vendido × 100</b>. Leve à gerência o número, o local e a causa provável, sem apontar pessoas.','R$ 300 de perda em R$ 30.000 de venda: quebra de 1%.']],
a:[{k:'o',q:'Chegou mercadoria do galpão. Coloque na ordem.',i:['Conferir a quantidade de volumes com a nota','Abrir, contar as peças e olhar etiqueta e estado','Anotar e fotografar qualquer diferença','Assinar o recebimento e registrar no sistema','Guardar as peças no lugar certo'],e:'A assinatura vem depois da conferência. Sempre.'}],f:'Rotinas usuais de prevenção de perdas no varejo; descrição da função de fiscal de loja da Oficina Muda'},
{t:'Prevenção é trabalho de todos',m:'Time atento',h:['O fiscal que ninguém queria por perto',['Quando Hélio entrava no estoque, a conversa parava. Ele anotava tudo, não explicava nada e só falava com as pessoas quando havia problema. “Lá vem ele”, diziam.','Um dia, a etiquetadora quebrou. As peças foram para o salão sem código por três dias. Todos sabiam. Ninguém contou a Hélio.','Ele descobriu no inventário, com 22 diferenças. A equipe não tinha escondido por maldade. Só tinha aprendido que falar com ele dava problema.'],'Como orientar a equipe, dar retorno e virar alguém que as pessoas procuram. A próxima cena é sua.','Hélio mudou o começo da conversa: em vez de “quem fez isso?”, passou a perguntar “como eu posso ajudar para isso não acontecer?”. Na semana seguinte, três pessoas o procuraram antes de o problema crescer.','Quem só cobra descobre tarde. Quem orienta descobre cedo.',[0,1],'Escolha uma orientação simples e explique à equipe em dois minutos, começando pelo motivo.'],c:[
['Explique o motivo','As pessoas seguem melhor uma regra que entendem. Diga <b>o que fazer</b>, <b>por quê</b> e <b>o que muda</b> no dia delas.','“Peça do provador volta logo para a arara. Assim a gente vende mais e não perde nenhuma.”'],
['Corrija em particular','Erro de processo se trata longe do cliente e dos colegas, com fato e solução. Corrigir em público humilha e ensina a equipe a esconder.','“Vi três peças sem etiqueta na arara 2. Vamos ver juntos o que aconteceu?”'],
['Nunca insinue culpa','Suspeita sobre colega não é assunto de corredor. Se houver um fato concreto, leve <b>só à liderança ou ao canal da empresa</b>, com data e registro, sem conclusão sua.','“Acho que foi a Fulana” pode destruir a reputação de alguém inocente.'],
['Reconheça o cuidado','Quem avisa uma falha está ajudando. Agradeça, resolva e conte o resultado. É assim que a prevenção vira hábito.','“O aviso da Bia evitou a perda de quatro peças. Obrigado!”']],
a:[{k:'d',q:'<b>Parte 1.</b> Você encontra seis peças sem etiqueta no salão, em pleno movimento. O que faz?',o:[['Pergunto alto quem deixou isso acontecer.',0,'Os clientes ouviram, e a equipe se calou.'],['Recolho as peças, identifico e, depois, converso com a equipe sobre a causa.',1,'A etiquetadora estava com defeito desde ontem. Ninguém sabia a quem avisar.'],['Deixo para o inventário.',0,'Duas foram vendidas com o preço errado.']]},{k:'d',q:'<b>Parte 2.</b> Um colega cochicha: “Acho que a Fulana anda levando peça”. Não há nenhum fato.',o:[['Começo a seguir a Fulana.',0,'Ela percebeu, adoeceu de preocupação, e nada havia de errado.'],['Conto para os outros, para todos ficarem atentos.',0,'O boato virou assunto da loja. Isso pode configurar assédio e calúnia.'],['Digo que não comento suspeita sem fato e, se ele tiver algo concreto, que leve à liderança.',1,'O boato parou ali. A conferência mostrou um erro de transferência entre lojas.']]}],f:'Descrição da função de fiscal de loja da Oficina Muda; Código Penal, art. 138 (calúnia)'}],
P:[['Perda é:',['Só o furto','Tudo o que sai do estoque sem virar venda','Desconto dado','Peça em promoção'],1,0],['O operador fiscal pode:',['Revistar bolsas','Deter suspeitos','Observar, registrar e comunicar','Perseguir na rua'],2,1],['A assinatura da nota vem:',['Depois de conferir','Antes de abrir','No fim do dia','Quando sobrar tempo'],0,2],['Diante de um boato sobre colega:',['Investigue sozinho','Avise a equipe','Siga a pessoa','Não espalhe; fato concreto vai à liderança'],3,3],['Quem precisa de curso e registro para fazer segurança é:',['O caixa','O vigilante','O gerente','O operador fiscal'],1,1]],
G:['Antes de procurar quem, descubra onde.','Ver, cuidar, registrar e comunicar.','Conte antes de assinar.','Um pedaço da loja por dia.','Suspeita não se espalha.']};

CURSOS['of-postura']={ft:'preto',prog:TF,n:'Postura profissional',p:'fiscais',ic:'FaUserCheck',cor:'#5f7254',d:'Presença, ética, sigilo e autocontrole de quem cuida da loja.',F:[
{t:'A mensagem do corpo',m:'Presença que acolhe',h:['Braços cruzados na porta',['Ivan ficava na entrada, de braços cruzados, sério, olhando cada pessoa de cima a baixo. Achava que estava prevenindo.','Uma senhora parou na calçada, viu a cena e comentou com a filha: “Vamos em outra. Parece que a gente já entra devendo”.','Ninguém reclamou. Ninguém avisou. A loja só vendeu um pouco menos naquele dia, e ninguém soube o motivo. O corpo de Ivan falou antes da vitrine.'],'Como a sua postura comunica respeito e, ao mesmo tempo, mostra que a loja é bem cuidada.','Ivan descruzou os braços, passou a circular e a dizer “bom dia, seja bem-vindo”. A loja ficou mais observada do que antes. E ninguém mais se sentiu vigiado.','Presença boa é aquela que o cliente agradece.',[0],'Peça a alguém de confiança para dizer o que a sua postura transmite na entrada da loja.'],c:[
['Presença não é intimidação','O objetivo é que todos percebam: <b>aqui tem alguém atento e disponível</b>. Corpo aberto, olhar gentil, cumprimento. Encarar, seguir e bloquear passagem transmitem suspeita.','“Boa tarde! Qualquer coisa, estou por aqui.”'],
['Circule com propósito','Ficar parado cria pontos cegos e parece vigilância. Circule arrumando, conferindo e ajudando. Você vê mais e incomoda menos.','Repor um cabide a dois metros é natural. Ficar parado a dois metros não é.'],
['Aparência e ferramentas','Uniforme limpo, crachá visível e rádio em volume baixo. Celular pessoal guardado. Nada de código ou apelido no rádio para falar de clientes.','O cliente ouve o rádio. Fale como se ele estivesse ao lado. Porque está.'],
['Distância confortável','Mantenha cerca de um braço e meio de distância. Fique <b>de lado</b>, e não de frente bloqueando o caminho. Nunca toque na pessoa.','Quem se sente livre para sair costuma ficar mais.']],
a:[{k:'c',q:'O que essa postura transmite?',g:['Cuidado','Ameaça'],i:[['Cumprimentar com o olhar e um sorriso',0],['Seguir a pessoa pelo corredor',1],['Arrumar a arara e oferecer ajuda',0],['Encarar em silêncio',1],['Ficar parado no meio da passagem',1],['Dizer o nome e onde pode ser encontrado',0]],e:'O mesmo objetivo pode ser alcançado sem constranger ninguém.'}],f:'Decreto 13.012/2026, art. 64, § 4º; Lei 8.078/1990 (CDC), art. 6º'},
{t:'Ética quando ninguém vê',m:'Palavra firme',h:['“Quebra essa para mim”',['Foi um pedido pequeno. Um colega querido saiu com uma peça para “provar em casa” e disse: “Depois eu acerto. Não anota, não. Quebra essa para mim”.','Jonas gostava dele. Eram três anos de almoço juntos. E, no fim das contas, era só uma camiseta.','A ética quase nunca chega com cara de decisão importante. Chega como favor, com um sorriso, em um dia comum. É no pequeno que a confiança se constrói. Ou se gasta.'],'Como agir diante de pedidos, presentes e atalhos, sem perder o respeito dos colegas.','“Gosto muito de você, e por isso não posso fazer assim. Vamos registrar juntos, leva dois minutos.” O colega reclamou, registrou e, mais tarde, pediu desculpas.','Ser justo com todos inclui os amigos.',[0],'Pense em um “favorzinho” comum na rotina e combine com a gerência qual é o jeito certo.'],c:[
['A mesma regra para todos','Se a regra vale para o cliente e não vale para o amigo, ela não é regra, é preferência. O respeito pela função nasce da <b>coerência</b>.','Compra de funcionário segue o procedimento, seja quem for.'],
['Conflito de interesse','Acontece quando algo pessoal pode influenciar a sua decisão: parentesco, amizade, dívida, presente. A saída é simples: <b>avise a liderança</b> e deixe outra pessoa decidir.','Seu primo veio trocar uma peça? Peça a outra pessoa para atender.'],
['Presente e vantagem','Não aceite brinde, dinheiro ou desconto para deixar passar uma diferença. Na dúvida, pergunte: <b>eu contaria isso para o RH com tranquilidade?</b>','Se precisa ser escondido, a resposta já apareceu.'],
['Assuma o próprio erro','Contou errado? Esqueceu de registrar? Avise logo. Erro contado cedo é correção. Erro escondido vira desconfiança.','“Errei a contagem de ontem. Já refiz, e aqui está o número certo.”']],
a:[{k:'d',q:'Um colega pede para sair com uma peça sem registrar, “só até amanhã”. O que você responde?',o:[['“Tudo bem, só dessa vez.”',0,'Na semana seguinte, foram dois pedidos. E você já não podia dizer não.'],['“Vou te denunciar!”, na frente de todos.',0,'Ele foi humilhado, e a equipe passou a te evitar.'],['“Não consigo fazer sem registro. Vamos ver com a gerência o jeito certo?”',1,'Foi simples. A regra ficou clara, e a amizade continuou.']]}],f:'Código de Conduta da empresa (consulte o RH)'},
{t:'Sigilo: o que você viu, você guarda',m:'Cofre fechado',h:['O vídeo que correu a cidade',['Era só um trecho da câmera. Uma cliente tropeçava na entrada, sem gravidade, e a cena era até engraçada. Um colega filmou a tela com o celular e mandou para um grupo.','À noite, o vídeo já estava em outros cinco. Na manhã seguinte, a cliente recebeu a própria queda da irmã, com uma risada embaixo.','Ela não processou a gravidade do tombo. Processou a exposição. Quem tem acesso à imagem tem nas mãos a intimidade de alguém.'],'Como lidar com câmeras, informações e ocorrências sem expor ninguém.','A loja restringiu o acesso às imagens e definiu quem pode ver e em que caso. O colega aprendeu do jeito mais caro. Você está aprendendo do jeito certo.','Imagem de cliente não é conteúdo. É dado pessoal.',[0],'Descubra quem, na sua loja, pode autorizar o acesso às imagens. Anote o nome.'],c:[
['Imagem é dado pessoal','A <b>LGPD</b> protege a imagem das pessoas. As câmeras servem à segurança do local, e só para isso. Copiar, filmar a tela, postar ou mostrar a amigos é proibido.','Nem “só para o grupo da equipe”.'],
['Quem pode ver','Só acessa quem foi autorizado, por um motivo registrado. Pedido de cliente, de outra loja ou de conhecido vai para a <b>gerência</b>. Pedido da polícia também passa pela gerência.','“Não posso mostrar, mas vou te colocar em contato com quem pode ajudar.”'],
['Onde câmera nunca entra','Provador, banheiro e vestiário são espaços de intimidade. <b>Nunca</b> pode haver câmera nem celular apontado para lá. Se encontrar um aparelho escondido, não mexa, isole e avise a liderança imediatamente.','Registrar nudez sem autorização é crime (Código Penal, art. 216-B).'],
['Ocorrência não é história para contar','O que aconteceu na loja se fala com a liderança e se escreve no registro. Não vai para o grupo, para casa nem para a loja ao lado. E nada de foto de “suspeito” no mural.','Lista ou foto de “suspeitos” expõe a loja a processo e, muitas vezes, atinge inocentes.']],
a:[{k:'p',q:'Ligue a situação à atitude certa.',i:[['Cliente pede para ver a gravação','Encaminhar à gerência'],['Colega quer filmar a tela da câmera','Impedir e explicar o motivo'],['Celular escondido no provador','Não mexer, isolar e avisar a liderança'],['Grupo pede foto de um “suspeito”','Não enviar e lembrar do sigilo']],e:'Sigilo protege o cliente, a empresa e você.'}],f:'Lei 13.709/2018 (LGPD); Código Penal, art. 216-B'},
{t:'Calma por dentro, firmeza por fora',m:'Eixo firme',h:['Doze horas em alerta',['Lauro chegava em casa e não conseguia desligar. Reparava na porta, no barulho, na sacola do vizinho. No trabalho, qualquer movimento parecia suspeito.','Um dia, um rapaz colocou a mão no bolso, e Lauro avançou dois passos. Era o celular. O rapaz ergueu as mãos, assustado. Os dois ficaram sem graça.','Ficar em alerta o tempo todo não deixa ninguém mais atento. Deixa cansado. E pessoa cansada enxerga perigo onde não existe.'],'Como cuidar de você para manter a atenção, a paciência e o bom julgamento.','Lauro pediu para reorganizar as pausas e passou a alternar a entrada com a conferência do estoque. Voltou a perceber os detalhes. E a dormir.','Atenção boa precisa de descanso.',[0,1],'Combine com a liderança as suas pausas e um rodízio de tarefas. Cumpra por uma semana.'],c:[
['Perceba os sinais','Ombros tensos, respiração curta, impaciência e a sensação de que “todos são suspeitos” mostram que você passou do ponto. Avise e faça uma pausa.','Se tudo parece ameaça, o problema pode ser o cansaço.'],
['A pausa de três passos','<b>Pare</b> por três segundos. <b>Solte o ar</b> devagar. <b>Pergunte</b>: o que eu realmente vi? Fato ou impressão?','Fato: “colocou a mão no bolso”. Impressão: “está escondendo algo”.'],
['Alterne as tarefas','Revezar entrada, estoque e conferência ajuda a manter a atenção. Pausa e refeição são direitos, não favor.','Meia hora de conferência descansa os olhos da porta.'],
['Peça apoio','Presenciou uma situação difícil? Conte à liderança e ao RH. Se a tensão continuar, com insônia ou medo frequente, procure um profissional de saúde. O <b>CVV (188)</b> escuta de graça, a qualquer hora.','Pedir ajuda também é postura profissional.']],
a:[{k:'c',q:'<b>Parte 1.</b> É fato ou impressão?',g:['Fato','Impressão'],i:[['Entrou com uma mochila',0],['Tem jeito de quem vai aprontar',1],['Pegou três peças e foi ao provador',0],['Está nervoso porque deve algo',1],['Saiu do provador com duas peças na mão',0]],e:'Só fatos entram no registro. Impressão não.'},{k:'d',q:'<b>Parte 2.</b> Você percebe que está irritado e desconfiado de todos. Ainda faltam três horas.',o:[['Aguento firme. Faz parte.',0,'No fim do dia, você foi ríspido com uma cliente que só procurava a saída.'],['Aviso a liderança, faço uma pausa e troco de tarefa por um tempo.',1,'Vinte minutos no estoque bastaram. Você voltou inteiro.'],['Desconto no rádio.',0,'A equipe ouviu. O cliente também.']]}],f:'NR-1 (fatores de risco psicossociais); CVV, 188'}],
P:[['A melhor presença na loja é:',['Braços cruzados na porta','Circular, cumprimentar e ajudar','Seguir as pessoas','Ficar escondido'],1,0],['Um amigo pede para sair sem registrar a peça. Você:',['Deixa passar','Grita com ele','Mostra o jeito certo de registrar','Finge que não ouviu'],2,1],['Imagens das câmeras:',['Só com autorização e motivo','Podem ir para o grupo','São de quem gravou','Podem ser postadas'],0,2],['“Tem jeito de quem vai aprontar” é:',['Fato','Prova','Registro','Impressão'],3,3],['No provador, câmera é:',['Permitida com aviso','Proibida sempre','Permitida à noite','Decisão do fiscal'],1,2]],
G:['Corpo aberto, olhar gentil, um cumprimento.','A mesma regra para todos.','O que viu na câmera fica na câmera.','Fato entra no registro. Impressão, não.','Pausa também é prevenção.']};

CURSOS['of-abordagem']={ft:'flor',prog:TF,n:'Abordagem preventiva',p:'fiscais',ic:'FaHandsHelping',cor:'#cb4f36',d:'Prevenir pelo atendimento e saber o que fazer quando o alarme toca ou surge uma dúvida.',F:[
{t:'Atender é a melhor prevenção',m:'Boas-vindas',h:['“Posso te ajudar?” valeu mais do que dez câmeras',['Um rapaz andava pela loja havia dez minutos, com uma jaqueta no braço, olhando para os lados. Nilo sentiu o alerta. A vontade foi ficar por perto, em silêncio, de olho.','Ele escolheu outra coisa. Chegou de lado, sorriu e disse: “Boa escolha! Quer provar? Eu te mostro o provador”.','O rapaz respirou aliviado: “Quero, sim. Eu estava procurando alguém para perguntar”. Os olhos que pareciam suspeitos estavam só procurando ajuda.'],'O que é uma abordagem preventiva e por que ela se parece tanto com um bom atendimento.','Ele comprou a jaqueta. E, se a intenção fosse outra, o resultado também seria bom: quem é visto e atendido dificilmente age. A mesma frase serve para as duas situações.','Atenda sempre. A prevenção vem junto.',[0],'Hoje, cumprimente todas as pessoas que passarem por você. Todas, sem escolher.'],c:[
['O que é abordagem preventiva','É aproximar-se <b>para atender</b>, de um jeito que mostra que a loja está presente. Não é interrogar, seguir nem insinuar. Vale para <b>todos os clientes</b>, do mesmo jeito.','Se você só aborda quem “parece suspeito”, isso não é prevenção. É discriminação.'],
['As quatro partes','<b>Cumprimente</b>, <b>ofereça algo útil</b>, <b>diga onde você está</b> e <b>dê espaço</b>. Leva dez segundos.','“Boa tarde! Se quiser, pego uma sacola para as peças. Estou ali perto do espelho.”'],
['Ajuda que organiza','Oferecer sacola, cabide, provador ou outro tamanho ajuda o cliente e mantém as peças acompanhadas. É gentileza e controle ao mesmo tempo.','“Quer que eu deixe essas três reservadas no provador para você?”'],
['Frases que não se usam','“Vai levar mesmo?”, “o que você tem aí?”, “já pagou isso?”, “estou de olho”. Elas acusam sem dizer que acusam. E podem virar um processo.','Se a frase só faria sentido para um suspeito, não diga.']],
a:[{k:'c',q:'É abordagem preventiva ou constrangimento?',g:['Preventiva','Constrangimento'],i:[['“Boa tarde! Quer uma sacola para as peças?”',0],['“O que você tem nessa mochila?”',1],['“O provador é por aqui. Eu te acompanho.”',0],['“Você vai pagar isso, né?”',1],['“Procurando algum tamanho? Eu verifico.”',0],['Seguir a pessoa sem dizer nada',1]],e:'A abordagem certa poderia ser dita a qualquer cliente, na frente de todos.'}],f:'Decreto 13.012/2026, art. 64, § 4º; Lei 8.078/1990 (CDC), art. 6º'},
{t:'O alarme tocou',m:'Sinal com respeito',h:['O apito mais alto do mundo',['A cliente tinha acabado de pagar. Passou pela porta com a filha, e o alarme disparou. Todo mundo olhou. A menina apertou a mão da mãe.','Naquele segundo, ela era inocente e se sentia culpada. O próximo a falar iria decidir como aquela história seria contada em casa.','Quase sempre, o alarme que toca conta um erro da loja: uma etiqueta que o caixa esqueceu de retirar. A pessoa não deve nada. Nem explicação.'],'Como agir quando o alarme toca, sem expor ninguém e sem passar do limite.','“Desculpe, acho que esquecemos uma etiqueta. A senhora prefere que a gente retire agora?” Foram vinte segundos ao lado do balcão. A menina ganhou um sorriso, e a mãe, um pedido de desculpas.','Alarme avisa sobre a etiqueta. Não sobre a pessoa.',[0],'Com o caixa, confira por um dia quantas etiquetas deixaram de ser retiradas.'],c:[
['A primeira suspeita é da loja','Comece assumindo que o erro pode ser de vocês. Fale baixo, aproxime-se de lado e <b>peça desculpas pelo incômodo</b>.','“Oi! Deve ter ficado uma etiqueta nossa. Posso resolver para você?”'],
['Convide, não ordene','Convide para um canto mais tranquilo, <b>sem levar para sala fechada</b>. A pessoa mostra a sacola <b>se quiser</b>. Você não abre, não pega e não toca. Se ela não quiser, agradeça e deixe ir.','“Se a senhora concordar, passamos a peça no balcão. É rapidinho.”'],
['O que diz a Justiça','O STJ entende que a conferência precisa ser <b>calma, educada e sem constrangimento</b>. Um supermercado foi condenado porque revistou e acusou uma adolescente em público. Ela tinha pago tudo.','E quem precisa provar que agiu com respeito é a loja.'],
['A regra de 2026 é clara','A <b>busca pessoal é proibida</b> até para o vigilante. Para o operador fiscal, que não é vigilante, a orientação é ainda mais simples: <b>não reviste ninguém</b>.','Nem bolsa, nem mochila, nem bolso. Nem “só uma olhadinha”.']],
a:[{k:'o',q:'O alarme tocou na saída de um cliente. Coloque na ordem.',i:['Aproximar-se de lado, com calma e voz baixa','Pedir desculpas e dizer que pode ser uma etiqueta esquecida','Convidar para ir ao balcão, se a pessoa quiser','Retirar a etiqueta e conferir a nota, se ela apresentar','Agradecer, desculpar-se outra vez e avisar o caixa'],e:'Em nenhum momento você acusa, toca ou impede a saída.'}],f:'STJ, REsp 2.185.387 (2025); Decreto 13.012/2026, art. 21, § 2º; Lei 8.078/1990 (CDC), art. 14'},
{t:'Quando existe uma dúvida real',m:'Cabeça fria',h:['Ele tinha certeza. E estava errado',['Osmar viu a cliente colocar uma blusa na bolsa. Viu mesmo. Esperou na porta e disse, alto: “Senhora, abra a bolsa”.','Ela abriu. A blusa estava lá. Junto com a nota, da compra do dia anterior: tinha voltado para trocar e desistiu.','A cena durou um minuto. O processo durou dois anos. O que Osmar viu era verdade. O que ele concluiu, não.'],'O que fazer quando você acha que viu um furto e quais atitudes nunca tomar.','Hoje, quando alguém tem certeza, Osmar pergunta: “O que você viu, exatamente?”. Essa pergunta já evitou três injustiças.','Ver é uma coisa. Concluir é outra.',[0],'Converse com a gerência: na sua loja, quem é chamado e quem liga para o 190?'],c:[
['Os três primeiros passos','<b>1.</b> Atenda: aproxime-se e ofereça ajuda. <b>2.</b> Avise a gerência, em particular. <b>3.</b> Observe e anote só fatos. Muitas vezes, o atendimento resolve sozinho.','“Quer que eu leve essa blusa para o caixa para você?” dá à pessoa a chance de devolver ou pagar.'],
['O que nunca fazer','Acusar, segurar, trancar a porta, levar para uma salinha, revistar, tomar documento, filmar com o celular ou correr atrás. Dependendo do caso, isso pode ser <b>constrangimento ilegal</b>, <b>calúnia</b> ou <b>cárcere privado</b>.','Nenhuma peça vale um processo. Muito menos uma agressão.'],
['E o flagrante?','A lei permite que qualquer pessoa prenda quem está cometendo um crime (CPP, art. 301). <b>Permite, não obriga.</b> Um erro sai muito caro. A orientação deste treinamento é não deter: a gerência decide e, se for o caso, chama a <b>polícia (190)</b>.','Deixe a prisão para quem tem preparo, equipamento e autoridade.'],
['Deixe ir e registre','Se a pessoa sair, deixe ir. Anote hora, descrição da <b>peça</b> e da <b>ação</b>, e preserve as imagens com a gerência. O registro ajuda a corrigir o ponto frágil e, se necessário, a fazer o boletim.','A peça se repõe. Você, não.']],
a:[{k:'d',q:'Você acredita ter visto alguém guardar uma peça na mochila. A pessoa segue pela loja. O que faz?',o:[['Espero na saída e peço para abrir a mochila.',0,'Se você estiver certo, há confronto. Se estiver errado, há processo.'],['Ofereço ajuda e uma sacola, aviso a gerência em particular e anoto o que vi.',1,'A pessoa disse “ah, já ia levar ao caixa” e pagou. Ninguém passou vergonha.'],['Aviso no rádio: “suspeito de mochila no corredor 2”.',0,'Metade da loja ouviu. Inclusive ele.']]}],f:'Código Penal, arts. 138, 146 e 148; Código de Processo Penal, art. 301; Decreto 13.012/2026, art. 64'},
{t:'Registro que protege',m:'Caneta precisa',h:['“Elemento em atitude suspeita”',['O livro de ocorrências dizia: “Elemento em atitude suspeita foi convidado a se retirar”. Três meses depois, chegou uma carta de um advogado.','Suspeita por quê? O que ele fez? Quem pediu? A que horas? Ninguém lembrava. A frase, que parecia proteger a loja, passou a ser a prova contra ela.','Palavra vaga esconde duas coisas: o que aconteceu e o preconceito de quem escreveu.'],'Como escrever um registro claro, justo e útil, que resista ao tempo.','O novo registro diz: “14h20. Cliente pediu troca sem a nota. Gerente explicou a política. Cliente saiu às 14h35”. Qualquer pessoa entende. Ninguém é ofendido.','Escreva como se a pessoa fosse ler. Um dia, ela pode ler.',[0,1],'Reescreva um registro antigo da loja, trocando opiniões por fatos.'],c:[
['As cinco perguntas','<b>Quando?</b> <b>Onde?</b> <b>O que aconteceu?</b> <b>Quem participou da equipe?</b> <b>O que foi feito?</b> Se responder às cinco, o registro está completo.','“16h05, provador 2, etiqueta encontrada no chão, sem peça. Conferi a arara e avisei a gerente Rosa.”'],
['Descreva a ação, não a pessoa','Cor da pele, corpo, roupa simples, sotaque ou jeito <b>não explicam conduta</b>. Não escreva “suspeito”, “elemento” ou “mal-encarado”.','Se tirar a descrição da pessoa e o texto ainda fizer sentido, está bom.'],
['Na hora certa','Escreva logo depois, enquanto lembra. Assine, coloque a data e entregue à gerência. Não apague nem reescreva: se errar, acrescente uma correção.','Dez minutos depois, você lembra de tudo. Dez dias depois, você inventa.'],
['Registro serve para melhorar','Uma vez por semana, leia os registros com a gerência: há horário, local ou produto que se repete? A resposta costuma ser uma mudança simples no layout ou na rotina.','Três etiquetas soltas no mesmo provador: hora de mudar a conferência ali.']],
a:[{k:'c',q:'<b>Parte 1.</b> Este trecho pode entrar no registro?',g:['Pode','Não pode'],i:[['“15h10, encontrada etiqueta sem peça no provador 1”',0],['“Homem com cara de quem apronta”',1],['“A gerente ofereceu a troca às 15h20”',0],['“Pessoa simples, claramente sem dinheiro”',1],['“Duas saias a menos na contagem da arara 3”',0]],e:'Fato, hora, lugar e providência. O resto é opinião.'},{k:'o',q:'<b>Parte 2.</b> Monte o registro na melhor ordem.',i:['Data e hora: 12/03, 16h05','Local: provador 2','Fato: etiqueta no chão, sem a peça','Providência: conferi a arara e avisei a gerente','Assinatura de quem registrou'],e:'Um registro assim ajuda a loja e protege você.'}],f:'Lei 13.709/2018 (LGPD); Lei 7.716/1989'}],
P:[['Abordagem preventiva é:',['Seguir quem parece suspeito','Aproximar-se para atender, igual para todos','Pedir para abrir a bolsa','Ficar na porta'],1,0],['O alarme tocou. A primeira frase é:',['“Abra a sacola”','“O que você pegou?”','“Desculpe, deve ter ficado uma etiqueta nossa”','“Espere a polícia”'],2,1],['Você acha que viu um furto. O certo é:',['Oferecer ajuda, avisar a gerência e anotar fatos','Trancar a porta','Segurar a pessoa','Gritar'],0,2],['Em um bom registro entra:',['A aparência da pessoa','A sua opinião','Um apelido','Hora, local, fato e providência'],3,3],['A pessoa saiu correndo com uma peça. Você:',['Corre atrás','Não persegue, avisa a gerência e registra','Pede ajuda aos clientes','Vai de moto'],1,2]],
G:['Cumprimente todos, sem escolher.','Alarme avisa sobre a etiqueta, não sobre a pessoa.','Não toque, não reviste, não tranque, não persiga.','Dúvida: atender, avisar, anotar.','Hora, local, fato e providência.']};

CURSOS['of-respeito']={ft:'palma',prog:TF,n:'Respeito e não discriminação',p:'fiscais',ic:'FaBalanceScale',cor:'#f1b241',d:'Reconhecer o próprio viés, conhecer a lei e cuidar bem de todos os públicos.',F:[
{t:'O viés que ninguém confessa',m:'Espelho honesto',h:['Dois clientes, a mesma mochila',['Às 10h, entrou um homem de terno, com uma mochila preta. Paulo disse: “Bom dia, senhor”. Às 10h15, entrou um rapaz negro, de chinelo, com uma mochila igual. Paulo pegou o rádio.','Ninguém mandou. Não houve maldade planejada. Ele simplesmente fez. Se alguém perguntasse, responderia: “É a experiência”.','Mas a mochila era a mesma. A diferença estava na cabeça de Paulo. E o rapaz percebeu. Quem passa por isso todos os dias percebe sempre.'],'O que é viés, como ele decide por você e o que fazer para impedir.','Um colega mostrou a Paulo as duas cenas na câmera, lado a lado. Ele ficou calado um tempo. Desde então, faz a mesma pergunta antes de agir: “Eu faria isso com o homem de terno?”.','A pergunta certa não é “quem é ele?”. É “eu faria isso com qualquer um?”.',[0],'Por um dia, conte quantas pessoas você cumprimentou e quantas só observou. Há um padrão?'],c:[
['O que é viés','É um <b>atalho</b> da mente: ela completa o que não sabe com ideias prontas, aprendidas ao longo da vida. Todos temos. O problema é obedecer sem perceber.','“Parece rico” e “parece perigoso” são frases sobre roupa e cor, não sobre atitude.'],
['Experiência ou preconceito?','A experiência verdadeira fala de <b>situações</b>: provador sem controle, horário de pico, peça sem etiqueta. Quando ela fala de <b>tipos de pessoa</b>, é preconceito com outro nome.','“Perco peças no horário de almoço” ajuda. “Aquele tipo apronta” só machuca.'],
['O teste da troca','Antes de agir, troque a pessoa na imaginação: outra cor, outra idade, outra roupa. A sua atitude seria <b>a mesma</b>? Se não seria, pare.','Dois segundos de teste evitam uma injustiça.'],
['Regra igual para todos','A forma mais segura de combater o viés é ter um padrão: <b>todos</b> são cumprimentados, <b>todos</b> recebem ajuda, <b>todos</b> levam o mesmo número de peças ao provador.','Quando a regra é igual, ninguém precisa adivinhar intenção.']],
a:[{k:'c',q:'Isso se baseia em situação ou em preconceito?',g:['Situação','Preconceito'],i:[['O provador 3 fica fora da visão',0],['Jovem de boné merece mais atenção',1],['Sábado à tarde há menos gente no salão',0],['Quem usa roupa simples só vem olhar',1],['A arara da entrada está sem etiqueta de segurança',0]],e:'Situação você corrige. Preconceito você interrompe.'}],f:'Lei 7.716/1989, art. 20-C'},
{t:'Discriminar é crime',m:'Lei na mão',h:['“Mas eu não falei nada”',['Ela entrou, e o fiscal foi atrás. Mudou de corredor, e ele também. Parou, e ele parou. Nenhuma palavra foi dita.','Quando ela reclamou, ouviu: “Mas ninguém falou nada para a senhora”. Era verdade. E não mudava nada.','Seguir, encarar, pedir a nota só de algumas pessoas: a discriminação nem sempre usa a voz. Quem é seguido entende o recado na primeira arara.'],'O que a lei diz sobre racismo e discriminação e o que fazer se você presenciar.','A gerente pediu desculpas em nome da loja, registrou o caso e mudou o procedimento. A cliente respondeu: “Eu só queria comprar um vestido”. A frase foi escrita no mural do estoque.','O silêncio também discrimina.',[0],'Combine com a equipe uma frase para interromper uma atitude discriminatória na hora.'],c:[
['Racismo e injúria racial','Ofender alguém por raça, cor, etnia ou origem é crime de <b>injúria racial</b>, com pena de 2 a 5 anos de prisão e multa. A Lei 7.716/1989 trata os crimes de racismo, que não prescrevem e não permitem fiança, segundo a Constituição.','“Foi brincadeira” não livra ninguém. Se for em tom de diversão, a pena <b>aumenta</b>.'],
['Impedir ou negar atendimento','Recusar a entrada ou o atendimento em loja por preconceito também é crime (art. 5º). Demorar de propósito ou mandar “procurar outro lugar” transmite a mesma mensagem.','A porta da loja é aberta para todos.'],
['Constrangimento conta','A lei orienta o juiz a considerar discriminatório o tratamento que cause <b>constrangimento, humilhação, vergonha, medo ou exposição</b> e que normalmente não seria dado a outros grupos.','Seguir só alguns clientes se encaixa bem nessa descrição.'],
['Se você presenciar','Interrompa com calma, acolha a pessoa, chame a liderança e registre os fatos. Ela tem o direito de chamar a polícia, e a loja deve colaborar. Discriminação por orientação sexual, identidade de gênero, religião ou deficiência também é proibida.','“Peço desculpas pelo que aconteceu. Como posso te ajudar agora?”']],
a:[{k:'d',q:'Pelo rádio, um colega diz: “Fica de olho naquele ali, você sabe o tipo”. O que você faz?',o:[['Vou atrás, só por garantia.',0,'O cliente percebeu, filmou e foi à delegacia. Com razão.'],['Respondo no rádio: “Vou atender, como faço com todos”. Depois, converso com o colega e aviso a liderança.',1,'O cliente foi bem recebido. O colega precisou ouvir o que nunca tinham dito a ele.'],['Finjo que não ouvi.',0,'Ele foi seguido por outra pessoa. O seu silêncio permitiu.']]}],f:'Lei 7.716/1989, arts. 2º-A, 5º, 20-A e 20-C; Constituição Federal, art. 5º, XLII'},
{t:'Públicos que pedem mais cuidado',m:'Cuidado sob medida',h:['O menino e o chaveiro',['O menino devia ter uns nove anos. Guardou um chaveiro no bolso, rápido, com aquela cara de quem sabe que fez errado. A mãe olhava vestidos.','Rui podia segurar o braço dele. Podia falar alto para “dar uma lição”. O menino nunca esqueceria. Nem a mãe. Nem a Justiça.','Ele se abaixou, ficou na altura dos olhos e disse à mãe, com um sorriso: “Acho que ele gostou do chaveiro. Quer que eu leve ao caixa?”.'],'Como agir com crianças, adolescentes, pessoas idosas e pessoas com deficiência.','A mãe entendeu, conversou com o filho ali do lado, baixinho, e pagou o chaveiro. O menino pediu desculpas. Rui respondeu: “Tudo certo, campeão”.','O jeito como se corrige ensina mais do que a correção.',[0],'Verifique se uma cadeira de rodas passa em todos os corredores da loja.'],c:[
['Crianças e adolescentes','Nunca toque, isole, interrogue ou acuse. Fale com o <b>responsável</b>, em particular. Se estiver sozinho e precisar de ajuda, fique por perto, em local visível, com outro colega, e chame a gerência.','O STJ cobra cuidado ainda maior nesses casos. O ECA proíbe expor a criança a vexame.'],
['Pessoas idosas','Esquecimento e confusão acontecem. Uma peça na bolsa pode ser distração. Ofereça ajuda, cadeira, água e tempo. Se a pessoa parecer perdida, procure um contato da família.','“A senhora quer que eu leve essa blusa ao caixa enquanto escolhe?”'],
['Pessoas com deficiência','Fale direto com ela, pergunte <b>se</b> e <b>como</b> quer ajuda e não toque na cadeira, na bengala ou no cão-guia. Movimentos, sons ou falta de contato visual podem fazer parte da deficiência, e não são “atitude suspeita”.','O cordão de girassol identifica deficiências ocultas. Nem todos usam.'],
['Mal-estar ou sofrimento','Se alguém estiver desorientado, chorando ou passando mal, isso é uma situação de <b>saúde</b>. Afaste curiosos, fale baixo, chame a gerência e, se preciso, o <b>SAMU (192)</b>.','Primeiro a pessoa. A peça se resolve depois.']],
a:[{k:'p',q:'Ligue a situação à melhor atitude.',i:[['Criança coloca um brinde no bolso','Falar com o responsável, com discrição'],['Senhora sai com uma peça no braço, distraída','Oferecer levar a peça ao caixa'],['Jovem evita o olhar e faz movimentos repetidos','Atender com calma, sem supor nada'],['Homem desorientado senta no chão','Afastar curiosos e pedir ajuda de saúde']],e:'O mesmo cuidado, ajustado a cada pessoa.'}],f:'Lei 8.069/1990 (ECA), arts. 18 e 232; Lei 13.146/2015 (LBI); Lei 14.624/2023 (cordão de girassol); STJ, REsp 2.185.387'},
{t:'Reparar um erro',m:'Coragem de voltar atrás',h:['“Eu me sinto suja”, disse ela',['A conferência mostrou que estava tudo pago. O fiscal devolveu a nota e disse: “Pode ir”. Como se fosse um favor.','A cliente não se mexeu. “Eu trabalho desde os quinze anos. Nunca peguei nada de ninguém. E agora eu me sinto suja.”','Não houve grito, nem empurrão, nem palavrão. E, mesmo assim, algo tinha se quebrado. O que se diz depois de um erro como esse?'],'Como reconhecer, reparar e aprender quando a loja constrange alguém. Você está na cena.','Ela aceitou o pedido de desculpas. Não prometeu voltar. Uma semana depois, voltou, e foi recebida pelo nome. Reparar não apaga o que aconteceu. Mas mostra quem você quer ser depois.','Pedir desculpas não diminui a autoridade. Mostra caráter.',[0,1],'Com a gerência, escreva um passo a passo de reparação para usar se um dia for necessário.'],c:[
['Reconheça sem “mas”','“Desculpe, mas é o procedimento” não é desculpa. Diga o que aconteceu e assuma. <b>Sem justificar</b>.','“Nós erramos com a senhora. Isso não devia ter acontecido.”'],
['Ouça até o fim','A pessoa pode estar com raiva ou chorando. Não peça calma. Ofereça um lugar para sentar, água e a presença da gerência.','“Quero ouvir como foi para a senhora.”'],
['Informe os direitos','A pessoa pode registrar reclamação, falar com a Ouvidoria, procurar o Procon ou a polícia. <b>Não tente impedir</b> e não ofereça brinde em troca de silêncio.','“Este é o contato da nossa Ouvidoria. Eu mesmo vou registrar o que aconteceu.”'],
['Mude o que causou','Registre os fatos, preserve as imagens e revise o procedimento com a equipe. Se foi viés, converse e treine. Erro sem mudança é só o primeiro de uma série.','“O que na nossa rotina permitiu que isso acontecesse?”']],
a:[{k:'d',q:'<b>Parte 1.</b> Estava tudo pago. A cliente está constrangida. O que você diz?',o:[['“Pode ir, está liberada.”',0,'Ela não estava presa. A frase só aumentou a humilhação.'],['“Nós erramos com a senhora. Sinto muito. A gerente já está vindo, e eu fico aqui com a senhora.”',1,'Ela chorou, mas ficou. Pela primeira vez, sentiu que alguém estava do lado dela.'],['“Desculpe, mas é o nosso trabalho.”',0,'O “mas” apagou a desculpa.']]},{k:'o',q:'<b>Parte 2.</b> Coloque a reparação na ordem.',i:['Reconhecer o erro e pedir desculpas','Ouvir como a pessoa se sente','Informar os canais e os direitos dela','Registrar os fatos com a gerência','Rever o procedimento com a equipe'],e:'Pessoa primeiro. Processo depois. Mudança sempre.'}],f:'Lei 8.078/1990 (CDC), arts. 6º e 14'}],
P:[['“Eu faria isso com qualquer um?” serve para:',['Assustar o cliente','Testar o próprio viés','Escolher quem seguir','Preencher o registro'],1,0],['Seguir só alguns clientes, sem dizer nada:',['É permitido','É experiência','Pode ser tratamento discriminatório','É cortesia'],2,1],['Uma criança guardou um brinde. Você:',['Fala com o responsável, com discrição','Segura o braço dela','Dá uma bronca','Chama a polícia'],0,2],['Depois de constranger alguém por engano:',['Diga “está liberada”','Ofereça brinde por silêncio','Diga que é o procedimento','Reconheça, ouça, informe e registre'],3,3],['Injúria racial em tom de brincadeira:',['Não é crime','Tem a pena aumentada','É só falta de educação','Depende da intenção'],1,1]],
G:['Eu faria isso com qualquer um?','Fale de situação, nunca de “tipo”.','Criança: fale com o responsável.','Erramos? Sem “mas”.','Presenciou discriminação? Interrompa, acolha e registre.']};

CURSOS['of-assedio']={ft:'palma',prog:TF,n:'Prevenção ao assédio moral e sexual',p:'fiscais',ic:'FaHandPaper',cor:'#b99678',d:'O que é, como a função exige cuidado redobrado e como agir e denunciar.',F:[
{t:'Assédio moral na rotina',m:'Respeito diário',h:['“Fica de olho nela”',['Depois de uma discussão com o supervisor, Rosa percebeu que passou a ser conferida todos os dias. A bolsa dela. O armário dela. Só o dela.','“É procedimento”, dizia Saulo, o fiscal. Mas ninguém mais era conferido. As colegas começaram a se afastar. Ninguém quer andar com quem está “na mira”.','Saulo não gritou nem ofendeu. Só cumpriu um pedido. E virou a ferramenta com que alguém machucava Rosa todos os dias.'],'O que é assédio moral, como ele pode usar a função de fiscal e onde está o seu limite.','Quando entendeu, Saulo disse ao supervisor: “Só posso fazer conferência igual para todos, pelo procedimento”. E levou o caso ao RH. Rosa voltou a almoçar acompanhada.','“Só estava cumprindo ordem” não protege quem humilha.',[0],'Confira: as regras de conferência da sua loja valem para todos, da mesma forma?'],c:[
['O que é assédio moral','São condutas abusivas que <b>humilham, isolam, ameaçam ou constrangem</b> alguém no trabalho, em geral de forma repetida. Pode vir da chefia, de colegas ou da equipe contra um líder.','Apelido, perseguição, boato, gelo e conferência “só para um” são exemplos.'],
['Quando a função vira arma','Quem fiscaliza tem um poder que os outros não têm. Vigiar uma pessoa por raiva, a pedido de alguém ou por boato é <b>perseguição</b>. Procedimento vale para todos ou não vale.','Sorteio ou regra igual: aceitável. Escolher a dedo: não.'],
['Revista de colegas','<b>Revista íntima é proibida por lei.</b> Qualquer conferência de pertences só pode seguir o procedimento da empresa, igual para todos, com discrição, <b>sem toque</b> e sem exposição. Na dúvida, não faça e pergunte ao RH.','Ninguém deve abrir a bolsa de um colega.'],
['Cobrar não é assediar','Orientar, corrigir em particular, registrar uma falha e cobrar um procedimento, com respeito, faz parte do trabalho. A diferença está em <b>como</b>, <b>onde</b> e <b>com quem</b>.','“Faltou registrar a troca. Vamos corrigir?” é gestão. “Você não serve nem para isso” é agressão.']],
a:[{k:'c',q:'Procedimento correto ou possível assédio?',g:['Procedimento','Possível assédio'],i:[['Conferir todos do mesmo jeito, pela regra',0],['Conferir só a colega que reclamou do chefe',1],['Corrigir um registro em particular',0],['Espalhar que alguém “está sendo observado”',1],['Chamar um colega por apelido ofensivo no rádio',1]],e:'Se a regra tem um alvo, não é regra.'}],f:'NR-1, item 1.4.1.1; Lei 14.457/2022, art. 23; Lei 13.271/2016 (proíbe revista íntima); CLT, art. 373-A, VI'},
{t:'Assédio e importunação sexual',m:'Limite que se respeita',h:['“Ela gosta de atenção”',['Toda manhã, um fiscal comentava a roupa da nova vendedora. No começo, ela sorriu, sem graça. Depois, passou a entrar pela porta dos fundos.','“Ela gosta, fica até vermelha”, ele dizia aos colegas. Ninguém corrigiu. Um deles até riu.','Ela não ficava vermelha de alegria. Ficava de vergonha. E começou a chegar mais tarde, para não cruzar com ele. Um elogio que faz alguém mudar de caminho não é elogio.'],'A diferença entre gentileza, assédio e importunação sexual, e o que a lei diz.','Um colega finalmente falou: “Cara, ela muda de porta por sua causa”. Ele ficou em silêncio. A vendedora procurou o RH, foi ouvida e voltou a entrar pela frente.','Se a pessoa muda de caminho, a resposta já foi dada.',[0],'Repare: alguém na sua loja evita um lugar ou uma pessoa? Pergunte, com cuidado, se está tudo bem.'],c:[
['O que é assédio sexual','É conduta de natureza sexual <b>não desejada</b>, que constrange. No Código Penal (art. 216-A), é crime constranger alguém para obter vantagem sexual usando a posição de chefia. No trabalho, a conduta entre colegas também é proibida e pode ser punida.','Convite insistente, comentário sobre o corpo, mensagem íntima, “brincadeira” com duplo sentido.'],
['O que é importunação sexual','Praticar <b>ato libidinoso</b> sem o consentimento da pessoa, como tocar ou se esfregar, é crime (art. 215-A), com pena de 1 a 5 anos. Não exige chefia: vale entre colegas, com clientes e na rua.','Encostar “sem querer” ao passar no corredor estreito não é acidente quando se repete.'],
['Consentimento é claro','Silêncio, riso sem graça e mudança de assunto <b>não são “sim”</b>. Um “não” dito uma vez basta. Insistir já é desrespeito.','Na dúvida entre elogiar o corpo ou o trabalho, elogie o trabalho.'],
['Vale para clientes também','Comentar o corpo de clientes, seguir alguém por interesse, pedir telefone pelo cadastro ou usar a câmera para olhar pessoas é grave. Pode levar à justa causa e à polícia.','O zoom da câmera não é brinquedo.']],
a:[{k:'c',q:'Respeitoso ou inadequado?',g:['Respeitoso','Inadequado'],i:[['“Ótimo trabalho no inventário!”',0],['“Com essa roupa, você distrai a gente”',1],['Insistir em um convite já recusado',1],['Perguntar se a pessoa precisa de ajuda com a caixa',0],['Usar a câmera para acompanhar uma cliente bonita',1]],e:'O que conta é o respeito e o consentimento, não a intenção de quem fala.'}],f:'Código Penal, arts. 215-A, 216-A e 216-B; Lei 14.457/2022, art. 23'},
{t:'Provador, câmera e contato físico',m:'Espaço protegido',h:['A cortina que ninguém abriu',['Uma cliente estava no provador havia vinte minutos. A fila crescia. “Bate lá e abre”, sugeriu alguém. “Deve estar aprontando.”','Tom foi até a entrada, ficou do lado de fora e disse, com voz tranquila: “Está tudo bem por aí? Precisa de outro tamanho?”.','Um segundo de silêncio. Depois, uma voz baixa: “Eu travei o zíper. Estou com vergonha”. Ele chamou uma vendedora. Se alguém tivesse aberto aquela cortina, nada consertaria o que viria depois.'],'Como proteger a intimidade das pessoas nos pontos mais delicados da loja.','A vendedora ajudou com o zíper. A cliente saiu rindo de alívio e levou o vestido. Nunca soube que alguém sugeriu abrir a cortina.','Entre a peça e a intimidade, a intimidade vence. Sempre.',[0],'Confira os provadores: todas as cortinas e portas fecham bem? Se não, peça o conserto hoje.'],c:[
['Provador: a regra de ouro','<b>Nunca</b> entre, abra, espie por baixo ou filme. Controle a <b>quantidade de peças</b> na entrada e na saída, com gentileza, igual para todos.','“São quatro peças? Aqui está a plaquinha. Se precisar de outro tamanho, é só chamar.”'],
['Zero toque','Não segure braço, ombro, bolsa ou roupa de ninguém. Nem para orientar, nem para apressar. O toque não autorizado muda tudo: vira agressão ou importunação.','Aponte o caminho com a mão aberta, sem encostar.'],
['Câmera com finalidade','A câmera cuida do local. Não serve para acompanhar corpos, namoros ou colegas. Provador, banheiro e vestiário não podem ter câmera, <b>em nenhuma hipótese</b>.','Todo acesso à imagem tem motivo, hora e nome.'],
['Nunca sozinho a portas fechadas','Conversa delicada com cliente ou colega deve ter <b>outra pessoa presente</b>, em local visível. Isso protege a pessoa e protege você. Se for com uma mulher, chame, sempre que possível, uma colega.','Sala trancada não é lugar de conversa.']],
a:[{k:'d',q:'Uma cliente entrou com cinco peças e saiu do provador com quatro. O que você faz?',o:[['Entro no provador com ela para procurar.',0,'Você invadiu a intimidade dela e se colocou em enorme risco.'],['Pergunto em voz alta onde está a outra.',0,'Todos olharam. A peça estava no gancho, atrás da porta.'],['Agradeço, recebo as quatro, espero ela se afastar e confiro o provador vazio. Se faltar, aviso a gerência.',1,'A peça estava no gancho. Ela nem soube que houve dúvida.']]}],f:'Código Penal, arts. 215-A e 216-B; Lei 13.271/2016; Lei 13.709/2018 (LGPD)'},
{t:'Agir, acolher e denunciar',m:'Rede de proteção',h:['O que você faz com o que viu?',['Pela câmera, você vê um gerente encurralar uma funcionária no corredor do estoque. Ela tenta sair. Ele coloca o braço na parede. Dura oito segundos.','Ele é seu chefe também. Ninguém mais viu. A imagem vai ser apagada em alguns dias, como todas.','Ela volta para o salão e sorri para um cliente. Você está com a verdade na mão, e com medo. Os dois sentimentos cabem na mesma pessoa. O que vem agora é uma escolha.'],'Como agir como testemunha, acolher quem sofreu e usar os canais. A decisão é sua.','A funcionária contou depois que já tinha acontecido outras vezes e que ninguém acreditaria nela. Desta vez, havia uma testemunha. O caso foi apurado com sigilo. Você não a salvou sozinho. Só não a deixou sozinha.','Quem vê e fala muda a história de alguém.',[0,1],'Salve no celular o contato do RH, da Ouvidoria e os números 180 e 190.'],c:[
['Se você presenciar','<b>Interrompa</b> com segurança, sem confronto: chame a pessoa por outro motivo. <b>Fique por perto.</b> Depois, pergunte como ela está e o que ela precisa.','“Fulana, estão te chamando no caixa.” Às vezes, isso basta para ela sair dali.'],
['Se alguém te contar','Ouça sem duvidar e sem perguntar o que ela vestia ou por que não reagiu. Diga os canais, ofereça companhia e respeite a decisão. <b>Não investigue por conta própria.</b>','“Obrigado por confiar em mim. A culpa não é sua. Quer que eu vá com você?”'],
['Preserve, sem espalhar','Se houver imagem, peça a preservação <b>pelo canal ou pelo RH</b>, com data e hora. Não copie, não filme a tela e não mostre a ninguém.','Anote já: dia, hora, local e câmera. A gravação pode ser apagada.'],
['Canais e proteção','<b>RH da Muda</b> (WhatsApp 21 96760-2566) e <b>Ouvidoria</b>. Fora da empresa: <b>180</b> (Central de Atendimento à Mulher), <b>190</b> em perigo imediato e Ministério Público do Trabalho. A denúncia pode ser anônima, e punir quem denuncia é proibido.','Se o assediador é o chefe, vá direto ao RH ou à Ouvidoria.']],
a:[{k:'d',q:'<b>Parte 1.</b> A cena está acontecendo agora, na tela. O que você faz primeiro?',o:[['Gravo a tela com o celular, para ter prova.',0,'A imagem dela agora está no seu bolso. Isso a expõe e te complica.'],['Vou até lá e chamo por ela: “Estão precisando de você no salão”.',1,'Ele recuou. Ela saiu. Nenhum confronto, e ela não ficou sozinha.'],['Espero para ver se piora.',0,'Oito segundos podem ser muito tempo para quem está encurralado.']]},{k:'o',q:'<b>Parte 2.</b> E depois? Coloque na ordem.',i:['Perguntar a ela, em particular, como está','Informar os canais e oferecer companhia','Anotar dia, hora, local e câmera','Levar o fato ao RH ou à Ouvidoria e pedir a preservação da imagem','Manter sigilo e ficar atento para que ela não sofra retaliação'],e:'Pessoa, informação, registro, canal e proteção.'}],f:'Lei 14.457/2022, art. 23; NR-1, item 1.4.1.1; Central de Atendimento à Mulher, 180'}],
P:[['Conferir só a colega que reclamou do chefe é:',['Procedimento','Possível assédio moral','Cuidado','Rotina'],1,0],['Importunação sexual:',['Só existe com chefia','Só acontece na rua','É praticar ato libidinoso sem consentimento','Não é crime'],2,1],['No provador, o fiscal pode:',['Controlar a quantidade de peças, com gentileza','Abrir a cortina','Olhar por baixo','Filmar a entrada da cabine'],0,2],['Ao presenciar um assédio, você:',['Grava com o celular','Espera piorar','Conta no grupo','Interrompe com segurança, acolhe e leva ao canal'],3,3],['O assediador é o seu chefe. Procure:',['Ninguém','O RH ou a Ouvidoria','O próprio chefe','As redes sociais'],1,3]],
G:['Regra com alvo não é regra.','Silêncio não é “sim”.','Provador: nunca entre, nunca abra, nunca filme.','Zero toque.','RH 21 96760-2566, Ouvidoria, 180 e 190.']};

CURSOS['of-crise']={ft:'preto',prog:TF,n:'Situações de tensão e emergência',p:'fiscais',ic:'FaFirstAid',cor:'#acb586',d:'Acalmar, proteger vidas e agir com ordem quando algo sai do normal.',F:[
{t:'Baixar a temperatura',m:'Voz de calma',h:['Quanto mais ele gritava, mais baixo ela falava',['“Eu quero falar com alguém que resolva!” O homem batia a palma da mão no balcão. As pessoas se afastavam. Ulisses, o fiscal, veio depressa e parou bem na frente dele, peito aberto.','O homem cresceu também. Agora eram dois homens se medindo, e ninguém mais falava da troca.','Foi a caixa quem resolveu. Saiu para o lado, falou baixinho: “Me conta o que aconteceu”. Ele precisou se calar para ouvir. E, calado, começou a se acalmar.'],'Como o corpo, a distância e a voz podem acabar com uma briga antes que ela comece.','Ulisses observou e aprendeu. Na vez seguinte, chegou de lado, com as mãos à vista e a voz lá embaixo. A discussão durou dois minutos. A troca, cinco.','Não vença a discussão. Termine com ela.',[0],'Treine com um colega: um reclama, o outro só usa voz baixa e perguntas. Troquem os papéis.'],c:[
['O corpo primeiro','Fique <b>de lado</b>, a uma distância segura, com as mãos à vista e abertas. Não aponte, não cerque, não bloqueie a saída. Quem se sente encurralado ataca.','Deixe sempre um caminho livre, para ele e para você.'],
['Voz e palavras','Fale mais baixo e mais devagar do que a pessoa. Use o nome dela, se souber. Troque “calma” por “entendi” e “você tem que” por “vamos ver”.','“Entendi que o senhor esperou muito. Vamos resolver isso agora.”'],
['Tire a plateia','Discussão com público cresce. Convide para um lugar mais tranquilo, <b>aberto e à vista</b>, e peça à equipe que continue atendendo normalmente.','“Vamos conversar ali perto da janela? Fica mais tranquilo.”'],
['Saiba a hora de sair','Ameaça, arma, pessoa muito alterada ou mais de uma pessoa agressiva: <b>afaste-se</b>, proteja os outros e ligue <b>190</b>. Você não é obrigado a resolver.','Recuar não é covardia. É protocolo.']],
a:[{k:'o',q:'Um cliente está gritando no caixa. Coloque na ordem.',i:['Aproximar-se de lado, com as mãos à vista','Falar baixo e mostrar que entendeu','Convidar para um lugar mais tranquilo e visível','Chamar a gerência para apresentar a solução','Registrar os fatos depois'],e:'Corpo, voz, lugar, solução e registro.'}],f:'Técnicas de comunicação para redução de conflitos'},
{t:'Furto, roubo e ameaça',m:'Vida primeiro',h:['Uma caixa registradora não vale um pai',['Era quase hora de fechar. Dois homens entraram, e um deles levantou a camisa. Todos entenderam. Valter era grande, forte e já tinha dado conta de brigas piores.','Ele pensou no dinheiro. Pensou que conseguiria. O corpo chegou a dar meio passo.','Então pensou na filha, que fazia sete anos no sábado. Baixou as mãos e disse, devagar: “Podem levar. Ninguém vai fazer nada”. Durou quarenta segundos.'],'O que fazer, e principalmente o que não fazer, em situações com risco à vida.','Levaram R$ 640. No sábado, Valter cortou o bolo com a mão ainda um pouco trêmula. A empresa ofereceu apoio psicológico a toda a equipe. O dinheiro, ninguém nem lembra.','Mercadoria tem seguro. Você tem família.',[0],'Descubra qual é o procedimento da loja em caso de assalto e onde está o telefone de emergência.'],c:[
['Furto e roubo são diferentes','<b>Furto</b> é levar sem violência. <b>Roubo</b> é levar com violência ou ameaça. Nos dois, o seu papel é <b>proteger pessoas e comunicar</b>. No roubo, a regra é uma só: não reaja.','Na dúvida se há arma, aja como se houvesse.'],
['Durante um assalto','Obedeça. Mãos à vista. <b>Avise antes de se mexer.</b> Fale pouco e devagar. Não encare, não discuta, não aperte nada escondido e não tente ser herói.','“Vou abrir a gaveta com a mão direita.”'],
['Logo depois','Não persiga. Feche a loja, veja se há feridos, ligue <b>190</b> e, se preciso, <b>192</b>. Não mexa no local. Cada pessoa anota o que lembra, sem combinar versões.','Roupa, altura, fala, direção da fuga. Só o que você viu.'],
['Cuide de quem ficou','Tremor, choro e insônia são reações comuns depois de um susto grande. Avise o RH. A empresa avalia a <b>CAT</b> e o apoio à equipe. Se os sintomas continuarem, procure atendimento de saúde.','Ninguém precisa voltar ao balcão no mesmo minuto.']],
a:[{k:'c',q:'Em um assalto, isso protege ou aumenta o risco?',g:['Protege','Aumenta o risco'],i:[['Avisar antes de mexer a mão',0],['Tentar tomar a arma',1],['Manter as mãos à vista',0],['Encarar para lembrar do rosto',1],['Correr atrás depois que saíram',1],['Ligar para o 190 quando for seguro',0]],e:'O melhor resultado de um assalto é todos voltarem para casa.'}],f:'Código Penal, arts. 155 e 157; Lei 8.213/1991, art. 21 (agressão no local de trabalho)'},
{t:'Mal súbito, incêndio e evacuação',m:'Mente em ordem',h:['A fumaça veio do provador',['Primeiro foi o cheiro. Depois, um fio de fumaça por cima da cortina. Um secador esquecido, uma tomada, um tecido por perto.','Havia onze pessoas na loja. Alguém gritou “fogo!”, e metade correu para a porta da frente. A outra metade ficou parada, olhando para quem parecia saber o que fazer.','Olhavam para Zeca. Ele sabia onde estava o extintor, porque tinha tirado uma caixa da frente dele na segunda-feira. Aquela caixa, na segunda, parecia só uma chatice.'],'O que fazer em emergências e por que elas são vencidas nos dias comuns.','Ele desligou o disjuntor, orientou a saída e apagou o começo do fogo, porque estava treinado e era pequeno. Se fosse maior, teria só saído. Todos riram depois. De alívio.','A emergência se vence na segunda-feira, tirando a caixa da frente.',[0],'Agora mesmo: encontre os extintores, veja a validade e confirme que as saídas estão livres.'],c:[
['Alguém passou mal','Veja se o local é seguro, chame <b>SAMU (192)</b> e a gerência, afaste curiosos e fique com a pessoa. Não dê remédio, água ou comida. Se ela não responde e não respira normalmente, avise isso ao 192 e siga as orientações.','Alguém espera a ambulância na porta, para ganhar tempo.'],
['Princípio de incêndio','Alerte, desligue a energia se for seguro e ligue <b>Bombeiros (193)</b>. Use o extintor <b>só se for treinado</b>, o fogo for pequeno e houver saída atrás de você. Senão, saia.','Em equipamento elétrico, nunca use água.'],
['Evacuar com calma','Voz firme e frases curtas: “Por aqui, por favor. Deixem as sacolas”. Ajude crianças, idosos e pessoas com deficiência. Não use elevador. <b>Confira provadores e banheiros</b>, se for seguro. Ninguém volta para buscar nada.','Combine antes um ponto de encontro do lado de fora.'],
['A ronda que salva','Todos os dias: saídas livres, extintores visíveis, fios em ordem, corredor sem caixas, luz de emergência funcionando. Achou um problema? Registre e avise a liderança e a CIPA ou o designado.','Cinco minutos de ronda valem mais do que qualquer coragem.']],
a:[{k:'p',q:'Ligue a situação à primeira atitude.',i:[['Cliente desmaia','Ver se é seguro, chamar o 192 e a gerência'],['Fumaça no provador, fogo grande','Alertar, retirar as pessoas e ligar 193'],['Extintor atrás das caixas, em um dia comum','Liberar o acesso e registrar'],['Pessoa ferida em um assalto, já sem perigo','Ligar 190 e 192, sem mexer no local']],e:'Na hora do susto, só lembramos do que treinamos antes.'}],f:'NR-23 (proteção contra incêndios); SAMU 192; Corpo de Bombeiros 193'},
{t:'Um turno completo',m:'Guardião da loja',h:['Sábado, 16h, tudo ao mesmo tempo',['O salão está cheio. O alarme acaba de tocar com uma senhora. No provador, há fila. Uma colega faz sinal do caixa, com cara de aflita. E o rádio chama o seu nome.','Você não tem quatro braços. Tem uma ordem de prioridades, tudo o que aprendeu nesta trilha e uma equipe.','É para esse sábado que serviram todos os outros dias. Respire. Vamos juntos, uma cena de cada vez.'],'Como usar tudo ao mesmo tempo: prioridade, abordagem, respeito e registro.','Às 20h, a porta desceu. Nenhuma peça faltou. Ninguém foi constrangido. A senhora do alarme voltou para se despedir. Não vai aparecer em nenhum relatório. Mas foi um grande dia de trabalho.','O melhor turno é aquele em que nada aconteceu, porque você estava lá.',[0,1],'No próximo turno cheio, use a ordem: pessoas, segurança do local, atendimento e mercadoria.'],c:[
['A ordem das prioridades','<b>1.</b> Vida e saúde. <b>2.</b> Segurança do local. <b>3.</b> Dignidade das pessoas. <b>4.</b> Mercadoria. Quando duas coisas competem, vale a que vem antes.','Entre uma peça e o respeito a um cliente, a escolha já está feita.'],
['Peça ajuda cedo','Dizer “preciso de alguém no provador” é organização. Quem tenta dar conta de tudo sozinho perde justamente o que era importante.','“Bia, você cobre o provador por cinco minutos? Vou atender o alarme.”'],
['Passagem de turno','Em dois minutos, conte: <b>o que aconteceu</b>, <b>o que ficou pendente</b> e <b>o que merece atenção</b>. Fatos, sem apelidos nem descrição de “suspeitos”.','“Provador 2 com a trava ruim. Conserto pedido. Falta contar a arara 5.”'],
['Aprenda com o dia','Antes de sair, pergunte: o que funcionou? O que eu faria diferente? O que precisa mudar na loja? Anote uma ideia. Uma só já melhora o próximo sábado.','“Se a arara da entrada fosse mais baixa, eu teria visto a fila antes.”']],
a:[{k:'o',q:'<b>Parte 1.</b> Tudo aconteceu junto. Em que ordem você age?',i:['A colega no caixa avisa que um cliente passou mal','Há água no chão da entrada','A senhora do alarme espera, constrangida','A arara 5 ainda não foi contada'],e:'Vida, segurança do local, dignidade e, por último, mercadoria.'},{k:'d',q:'<b>Parte 2.</b> O cliente já recebeu ajuda. Agora, a senhora do alarme.',o:[['“A senhora pode abrir a sacola?”',0,'Ela esperou sozinha, sendo olhada, e ainda recebeu uma ordem.'],['“Desculpe a demora e o susto. Deve ser uma etiqueta nossa. Se a senhora quiser, eu resolvo ali no balcão.”',1,'Ela sorriu: “Ainda bem que é você”. Era a etiqueta. Era sempre a etiqueta.'],['Faço sinal para ela ir embora.',0,'O alarme parou, mas a vergonha foi com ela.']]}],f:'Conteúdos dos treinamentos anteriores desta trilha; Decreto 13.012/2026, art. 64, § 4º'}],
P:[['Com alguém alterado, a melhor posição é:',['De frente, peito aberto','De lado, mãos à vista e distância segura','Bloqueando a saída','Atrás da pessoa'],1,0],['Em um assalto, você:',['Reage se puder','Corre atrás','Obedece, avisa antes de se mexer e não reage','Discute'],2,1],['Uma pessoa desmaiou. Você:',['Vê se é seguro, chama o 192 e fica com ela','Dá água','Dá um remédio','Levanta a pessoa'],0,2],['A ordem das prioridades é:',['Mercadoria, vida, local, dignidade','Dignidade, mercadoria, vida, local','Local, mercadoria, vida, dignidade','Vida, local, dignidade, mercadoria'],3,3],['Extintor atrás de caixas:',['Só importa se houver fogo','Libere, registre e avise','Deixe para a vistoria','É problema do estoque'],1,2]],
G:['Voz baixa, corpo de lado, saída livre.','Assalto: não reaja. Avise antes de se mexer.','190 polícia, 192 SAMU, 193 bombeiros.','Saída livre e extintor à vista, todos os dias.','Vida, local, dignidade, mercadoria.']};
/* ===== TRILHA DE LOGÍSTICA: 12 treinamentos, 3 fases cada =====
   Base conferida em 30/12/2026: NR-11 (11.1.5, 11.1.6, 11.3.3), NR-17 (17.5), CLT arts. 198 e 390 */
const TL='Trilha de Logística',LG=(id,ft,n,ic,cor,d,F,P,G)=>{CURSOS[id]={ft,prog:TL,n,p:'logistica',ic,cor,d,F,P,G}},ROT='Boas práticas de logística; adapte ao procedimento da sua unidade';
LG('lg-receb','tecidos','Recebimento e conferência','FaTruckLoading','#5f7254','Contar, comparar e registrar antes de assinar: onde a qualidade do estoque começa.',[
{t:'A porta por onde tudo entra',m:'Porta segura',h:['O erro entrou às oito e só apareceu às seis',['O caminhão chegou com pressa. “Assina aqui, chefe, que eu estou em fila dupla.” Davi assinou. Eram 12 volumes na nota e, no chão, 12 volumes. Ele achou que eram.','Às seis da tarde, a loja cobrou uma caixa. Eram 11. O motorista já estava em outra cidade, e a assinatura de Davi dizia que estava tudo certo.','Quem recebe tem um poder que ninguém mais tem: parar o erro na porta. Depois que ele entra, passa a ser de todo mundo.'],'O que conferir antes de assinar e por que dois minutos valem o dia.','No recebimento seguinte, Davi disse: “Só um instante, vou contar”. Eram 11 outra vez. O motorista achou a caixa atrás do banco. Problema resolvido em trinta segundos.','Assinou, é seu.',[0],'No próximo recebimento, conte os volumes em voz alta, ao lado do motorista.'],c:[
['As quatro conferências','<b>Documento:</b> é para nós? <b>Volumes:</b> a quantidade bate? <b>Embalagem:</b> está inteira e seca? <b>Conteúdo:</b> a peça e a quantidade são as da nota?','As três primeiras se fazem com o motorista presente.'],
['O que olhar na nota','Confira <b>destinatário</b>, <b>número</b>, <b>data</b>, <b>itens</b> e <b>quantidades</b>. A folha que acompanha a carga é o <b>DANFE</b>, o resumo impresso da nota fiscal eletrônica.','Número de volumes na nota: 12. No chão: 12. Só então, a caneta.'],
['Lugar pronto ajuda','Receba em uma área livre, iluminada e separada do que já foi conferido. Misturar o novo com o antigo é a forma mais rápida de perder a conta.','Uma fita no chão resolve: “a conferir” de um lado, “conferido” do outro.']],
a:[{k:'o',q:'O caminhão chegou. Coloque na ordem.',i:['Ver se a nota é para a sua unidade','Contar os volumes com o motorista','Olhar se as embalagens estão inteiras e secas','Anotar na nota qualquer problema','Assinar o recebimento'],e:'A assinatura é a última etapa, nunca a primeira.'}],f:ROT},
{t:'Quando não bate',m:'Diferença resolvida',h:['“Depois a gente vê isso”',['Faltavam duas blusas. O colega falou: “Depois a gente vê isso”. Elvira colocou a caixa de lado e foi atender outra coisa. O “depois” virou quinta-feira.','Na quinta, ninguém lembrava se eram duas blusas ou duas saias, nem de qual caixa. A discussão durou mais do que a conferência inteira.','Diferença é como leite fora da geladeira: resolvida na hora, não é nada. Deixada para depois, estraga.'],'Como registrar falta, sobra e avaria de um jeito que resolve o problema.','Agora, Elvira fotografa, anota e avisa em cinco minutos. O galpão responde no mesmo dia. “Depois” deixou de ser um lugar no estoque.','Diferença se resolve quente.',[0],'Crie uma mensagem padrão de diferença: nota, item, quantidade, foto e hora.'],c:[
['Três tipos de diferença','<b>Falta:</b> veio menos. <b>Sobra:</b> veio mais. <b>Avaria:</b> veio danificado. As três são registradas. Sobra também é problema: em algum lugar, está faltando.','Recebeu uma peça a mais? Outra loja está procurando por ela.'],
['Registro completo','<b>Número da nota</b>, <b>item</b>, <b>quantidade esperada e recebida</b>, <b>foto</b>, <b>data e hora</b>. Anote também na via da nota, antes de o motorista sair.','“NF 4521, blusa M azul: nota 6, recebido 4. Foto anexa. 9h15.”'],
['Separe e identifique','Coloque a peça com problema em um local próprio, com etiqueta do motivo. Ela não pode se misturar ao estoque bom nem ficar sem dono.','Etiqueta: “AVARIA, mancha na manga, NF 4521, aguardando ateliê”.']],
a:[{k:'c',q:'Que registro ajuda a resolver?',g:['Resolve','Não resolve'],i:[['“NF 4521, faltam 2 blusas M azuis, 9h15, foto”',0],['“Veio faltando coisa”',1],['“Caixa 3 molhada, 5 peças manchadas, fotos”',0],['“Acho que era para vir mais”',1]],e:'Se outra pessoa consegue agir só com o que você escreveu, está bom.'}],f:ROT},
{t:'Dia de caminhão cheio',m:'Recebedor de confiança',h:['Três entregas ao mesmo tempo',['São 9h de segunda. Um caminhão na porta, outro buzinando e uma transferência que chegou de surpresa. O telefone toca. Alguém pergunta onde põe a caixa.','É nesse momento que o cuidado costuma ir embora. “Hoje não dá para conferir, tem muita coisa.” Só que é justamente hoje que o erro entra.','Respire. Um de cada vez. A manhã é sua.'],'Como organizar a pressão sem abrir mão da conferência.','Às 11h, as três cargas estavam conferidas. Uma tinha diferença, já registrada. Ninguém percebeu como foi difícil. É assim que se reconhece um bom trabalho.','Pressa não muda a conta. Só esconde o erro.',[0,1],'Combine com os parceiros horários de entrega, para não chegar tudo junto.'],c:[
['Fila organizada','Receba <b>uma carga por vez</b>. Peça ao próximo que aguarde e diga quanto tempo leva. Carga aberta ao lado de carga aberta é mistura certa.','“Termino esta em dez minutos e já te atendo.”'],
['Volume agora, conteúdo depois','Se não der para abrir tudo na hora, confira <b>volumes e embalagem</b>, escreva na nota “conteúdo a conferir” e separe. Depois, abra o quanto antes.','Prazo combinado: conteúdo conferido no mesmo dia.'],
['Peça ajuda por função','Um conta, um anota, um guarda. Três pessoas fazendo tudo ao mesmo tempo contam três vezes errado.','Quem conta não atende telefone.']],
a:[{k:'d',q:'<b>Parte 1.</b> O motorista insiste: “Assina logo, estou atrasado”. Faltam cinco volumes para contar.',o:[['Assino e conto depois.',0,'Faltava um. A nota assinada dizia o contrário.'],['“Entendo a pressa. Em dois minutos eu termino e você sai com tudo certo.”',1,'Ele ajudou a contar. Saiu em um minuto e meio.'],['Mando ele voltar outro dia.',0,'A loja ficou sem mercadoria por uma questão de dois minutos.']]},{k:'d',q:'<b>Parte 2.</b> Uma caixa está molhada, mas a quantidade está certa.',o:[['Assino sem comentar. A quantidade bate.',0,'Doze peças manchadas, e ninguém pôde reclamar.'],['Abro na frente do motorista, fotografo e anoto na nota antes de assinar.',1,'A avaria ficou registrada, e as peças foram direto ao ateliê.'],['Guardo no fundo, para secar.',0,'Mofou. E contaminou a caixa do lado.']]}],f:ROT}],
[['Antes de assinar, é preciso:',['Guardar tudo','Conferir documento, volumes e embalagem','Ligar para a loja','Tirar a etiqueta'],1,0],['Veio uma peça a mais. Você:',['Fica quieto','Vende','Registra a sobra','Devolve ao motorista sem anotar'],2,1],['Sem tempo de abrir as caixas:',['Escreva “conteúdo a conferir” e separe','Assine sem ressalva','Recuse tudo','Misture ao estoque'],0,2],['O DANFE é:',['O recibo do motorista','O contrato','A etiqueta','O resumo impresso da nota eletrônica'],3,0],['Um bom registro de diferença tem:',['Só a sua opinião','Nota, item, quantidade, foto e hora','O nome do culpado','Um áudio'],1,1]],
['Assinou, é seu.','Documento, volumes, embalagem, conteúdo.','Diferença se resolve na hora.','Nota, item, quantidade, foto e hora.','Uma carga por vez.']);
LG('lg-triagem','flor','Triagem e classificação das peças','FaTags','#cb4f36','Decidir o melhor destino de cada peça, com critério e olhar treinado.',[
{t:'O olhar que decide',m:'Olho clínico',h:['Três segundos para decidir uma vida inteira',['A calça tinha uma mancha do tamanho de uma moeda. Na mão de uma pessoa apressada, iria para o descarte. Três segundos, e fim.','Na mão de Íris, ela foi virada, esticada, vista contra a luz. O tecido era forte. A mancha ficava bem onde caberia um bolso.','Triagem é o primeiro momento em que a moda circular acontece de verdade. Antes do design, antes da costura, existe alguém que olha e pensa: “isto ainda serve”.'],'Quais são os destinos possíveis e como avaliar cada peça com atenção.','A calça ganhou um bolso bordado e saiu na primeira semana. Íris viu na vitrine e não contou para ninguém. Só sorriu.','Triagem boa enxerga o que a peça ainda pode ser.',[0],'Escolha uma peça que iria para o descarte e pergunte ao ateliê o que daria para fazer.'],c:[
['Os quatro destinos','<b>Venda direta:</b> está perfeita. <b>Reparo:</b> tem um defeito que se conserta. <b>Transformação:</b> o tecido é bom, mas a peça pede uma nova forma. <b>Reciclagem ou descarte correto:</b> não dá para aproveitar.','Botão faltando é reparo. Manga rasgada em tecido ótimo pode ser transformação.'],
['Onde olhar, sempre na mesma ordem','<b>Frente, costas, avesso, costuras, fechos, barra e etiqueta.</b> Seguir a mesma sequência evita esquecer um ponto. Use boa luz e mãos limpas.','A mancha adora se esconder embaixo do braço. Olhe lá.'],
['Dúvida tem lugar próprio','Se não souber decidir, não chute. Coloque na caixa “avaliar com o ateliê”. Decisão errada na triagem vira retrabalho depois.','“Tecido bom, furo pequeno no ombro: conserta ou transforma?”']],
a:[{k:'c',q:'Qual é o melhor destino?',g:['Venda direta','Reparo','Transformação'],i:[['Camisa perfeita, com etiqueta',0],['Saia com o zíper quebrado',1],['Jaqueta com a manga destruída e o resto em ótimo estado',2],['Blusa sem um botão',1],['Vestido sem nenhum defeito',0]],e:'O destino depende do defeito e do que ainda está bom.'}],f:'Lei 12.305/2010 (ordem de prioridade: reutilizar antes de reciclar e descartar)'},
{t:'Um critério para todos',m:'Régua única',h:['Para o Otto, passa. Para a Lia, não',['A mesma blusa, com o mesmo fio puxado, passou por duas mesas. Na mesa de Otto, foi para a venda. Na de Lia, para o reparo.','Nenhum dos dois estava errado. Só que cada um usava a própria régua. A loja recebia peças diferentes a cada dia, e o cliente nunca sabia o que esperar.','Quando o critério mora na cabeça de cada um, a qualidade depende da escala de trabalho.'],'Como classificar igual, seja quem for que esteja na mesa.','Os dois montaram um mural com dez fotos: “isto passa”, “isto não passa”. Em uma semana, as mesas falavam a mesma língua.','Critério bom é aquele que dá para fotografar.',[0],'Com um colega, classifiquem dez peças separadamente e comparem os resultados.'],c:[
['Defeito ou característica?','Pequenas variações de cor e emenda visível podem ser <b>característica</b> do upcycling. Furo, costura aberta, mancha e mau cheiro são <b>defeito</b>. Na dúvida, consulte o padrão.','Dois tons de jeans na mesma saia: característica. Barra descosturada: defeito.'],
['Padrão visual','Fotos de exemplo, perto da mesa, ensinam mais do que uma página de regras. Atualize quando aparecer um caso novo.','Foto da peça, seta no detalhe e uma palavra: “passa” ou “repara”.'],
['Etiquete com o motivo','Toda peça que não vai direto para a venda leva <b>destino e motivo</b>. Quem recebe não precisa procurar o defeito outra vez.','“REPARO: zíper. Triagem: Lia, 12/03.”']],
a:[{k:'c',q:'Característica do upcycling ou defeito?',g:['Característica','Defeito'],i:[['Emenda aparente, bem costurada',0],['Costura abrindo na lateral',1],['Tons diferentes do mesmo tecido',0],['Mancha de óleo na frente',1],['Bolso feito com outra estampa',0]],e:'O que foi escolhido é característica. O que escapou é defeito.'}],f:ROT},
{t:'Cuidar de quem tria',m:'Mesa cuidada',h:['O alfinete que estava na manga',['Era a 80ª peça do dia. Noel passou a mão pela manga, como sempre, e sentiu a picada. Um alfinete esquecido. Uma gota de sangue na blusa branca e um susto.','Peça que chega traz história. Às vezes, traz também alfinete, poeira, papel no bolso ou mofo.','Quem tria toca em tudo antes de todos. Por isso, merece ser o mais protegido.'],'Como trabalhar com segurança e atenção, e o que fazer com o que se encontra nos bolsos.','Noel lavou o ferimento, avisou a liderança e registrou. A partir dali, a mesa ganhou luvas, uma almofada de alfinetes e uma regra: primeiro olhar, depois passar a mão.','Primeiro os olhos, depois as mãos.',[0],'Monte a sua mesa: luz, luva, recipiente para cortantes e um pano limpo.'],c:[
['Proteção da mesa','Use os <b>EPIs indicados</b> pela empresa, como luva e máscara quando houver poeira ou mofo. Alfinete e lâmina vão em <b>recipiente rígido</b>, nunca no lixo comum.','Peça com mofo fica em saco fechado e separado.'],
['Picou, cortou?','Lave com água e sabão, avise a liderança e o RH e procure atendimento para avaliação. Registre, mesmo que pareça pequeno.','“Foi só uma picadinha” também se conta.'],
['Achou algo no bolso?','Dinheiro, documento ou objeto pessoal: não guarde com você. Entregue à liderança, com registro de data e da peça onde estava.','A sua honestidade também passa pela triagem.'],
['Corpo em dia','Mesa na altura do cotovelo, peças perto, pausas curtas e alternância de tarefa. O braço cansado erra mais do que o olho.','A cada hora, levante, alongue e olhe para longe.']],
a:[{k:'d',q:'Em um bolso, você encontra R$ 100 e um anel. Ninguém viu.',o:[['Fico com o dinheiro e entrego o anel.',0,'Isso é apropriação. E você saberia todos os dias.'],['Entrego os dois à liderança, com o registro da peça e da data.',1,'O fornecedor localizou a dona. O anel era da avó dela.'],['Coloco de volta no bolso e sigo.',0,'A peça foi para a lavagem, e o anel se perdeu.']]}],f:'NR-6 (EPI); NR-17 (ergonomia); '+ROT}],
[['Zíper quebrado em uma saia boa pede:',['Descarte','Reparo','Venda direta','Esconder'],1,0],['Sem saber o destino da peça, você:',['Chuta','Descarta','Separa para avaliar com o ateliê','Manda para a loja'],2,0],['O critério deve ser:',['Igual para todos, com exemplos visuais','De cada pessoa','Do humor do dia','Segredo'],0,1],['Alfinete encontrado vai para:',['O bolso','O lixo comum','O chão','Um recipiente rígido'],3,2],['Emenda aparente bem costurada é:',['Defeito','Característica','Avaria','Falta'],1,1]],
['Venda, reparo, transformação, reciclagem.','Sempre a mesma ordem de olhar.','Etiqueta com destino e motivo.','Primeiro os olhos, depois as mãos.','Achou no bolso, entregue.']);
LG('lg-estoque','preto','Organização do estoque e endereçamento','FaWarehouse','#713127','Cada peça com um lugar, cada lugar com um nome.',[
{t:'Um endereço para cada peça',m:'CEP do estoque',h:['“Só o Raul sabe onde está”',['A loja pediu uma jaqueta tamanho G. Raul estava de férias. Quatro pessoas procuraram por uma hora e meia. Ligaram para ele na praia.','“Terceira prateleira, atrás das caixas de Natal”, ele disse, rindo. Todos riram também. Mas a cliente já tinha ido embora.','Quando o estoque mora na memória de uma pessoa, a empresa tira férias junto com ela.'],'O que é endereçamento e como criar um sistema que qualquer pessoa entende.','Raul voltou e encontrou placas em cada prateleira. No começo, sentiu ciúme. Depois, tirou as primeiras férias sem telefone da vida.','Estoque bom funciona sem você.',[0],'Escolha uma estante e crie o endereço de cada prateleira hoje.'],c:[
['Como se lê um endereço','Vá do maior para o menor: <b>rua</b>, <b>estante</b>, <b>prateleira</b> e <b>posição</b>. Use letras e números curtos.','<b>A-02-3</b>: rua A, estante 2, prateleira 3.'],
['Placa visível, sistema igual','O endereço precisa estar <b>na prateleira</b> e <b>no registro</b>. Se mudar a peça de lugar, mude o registro na mesma hora.','Etiqueta grande, na altura dos olhos, sempre do mesmo lado.'],
['Fixo ou variável','No endereço <b>fixo</b>, cada tipo de peça tem o seu lugar. É simples, bom para estoques pequenos. No <b>variável</b>, a peça vai para onde há espaço, e o sistema registra. Exige disciplina.','Peças únicas funcionam bem no variável, desde que tudo seja anotado.']],
a:[{k:'p',q:'O endereço é <b>B-03-2-05</b>. Ligue cada parte.',i:[['B','Rua'],['03','Estante'],['2','Prateleira'],['05','Posição']],e:'Quem lê o endereço acha a peça, mesmo no primeiro dia de trabalho.'}],f:ROT},
{t:'O lugar certo para cada coisa',m:'Mapa inteligente',h:['Duzentos passos por dia, à toa',['A peça mais vendida ficava no fundo, na prateleira mais alta. Todo dia, Beto ia até lá, subia na escada, descia e voltava. Quarenta vezes.','Na frente, ao alcance da mão, ficavam os enfeites de uma festa que só acontecia em dezembro.','Ninguém tinha decidido assim. O estoque só foi ficando. Estoque sem decisão se organiza pela ordem de chegada, e não pela de uso.'],'Como usar a Curva ABC e regras simples para andar menos e achar mais rápido.','Em uma tarde, trocaram tudo de lugar. Beto contou os passos no dia seguinte: menos da metade. As costas dele perceberam antes do relógio.','O que mais sai deve estar mais perto.',[0],'Liste as dez peças que mais saem. Elas estão perto da saída e na altura da mão?'],c:[
['Curva ABC','Classifique pelo quanto cada item sai ou vale. <b>A:</b> poucos itens, muita saída. <b>B:</b> intermediários. <b>C:</b> muitos itens, pouca saída. A fica perto, C pode ficar longe.','Básicos do dia a dia: A. Enfeite de Natal, em março: C.'],
['Peso e altura','<b>Pesado embaixo</b>, leve em cima, e o mais usado <b>entre o joelho e o ombro</b>. É mais seguro para quem pega e para quem passa.','Caixa de aviamento na prateleira de baixo. Cabides vazios no alto.'],
['PEPS: primeiro que entra, primeiro que sai','Coloque o novo <b>atrás</b> e retire o antigo da frente. Evita peça esquecida, amarelada ou fora de estação.','Data de entrada na etiqueta ajuda a não errar.'],
['Espaço que respira','Mantenha os corredores livres e as pilhas a pelo menos <b>50 cm</b> das paredes, como pede a NR-11. Nunca bloqueie extintor, quadro de luz ou saída.','Se precisa andar de lado, o corredor está pequeno demais.']],
a:[{k:'c',q:'Onde deve ficar?',g:['Perto e à mão','Longe ou no alto','Embaixo'],i:[['Camiseta que sai todos os dias',0],['Caixa pesada de aviamentos',2],['Enfeites de Natal, leves, em abril',1],['Fardo de tecido de 20 kg',2],['Peças do pedido de hoje',0]],e:'Uso decide a distância. Peso decide a altura.'}],f:'NR-11, item 11.3.3; NR-17, item 17.5; '+ROT},
{t:'Ordem que dura',m:'Guardião da ordem',h:['O estoque mais bonito durou nove dias',['Foi um mutirão de sábado. Pizza, música, prateleiras etiquetadas, tudo brilhando. Tiraram foto. Postaram.','Na segunda-feira seguinte, uma caixa ficou “só um minutinho” no corredor. Na quarta, eram quatro. No nono dia, a foto parecia de outro lugar.','Arrumar é um evento. Manter é um hábito. E hábito não nasce de mutirão.'],'Como usar o método 5S para que a organização não dependa de um sábado.','Trocaram o mutirão por dez minutos no fim de cada turno. Ninguém postou foto. Três meses depois, o estoque continuava igual ao daquele sábado.','Dez minutos por dia vencem um sábado por ano.',[0,1],'Hoje, nos últimos dez minutos do turno, devolva tudo ao lugar. Repita amanhã.'],c:[
['Os cinco sensos','O método japonês <b>5S</b> tem cinco passos: <b>utilização</b> (separar o que serve), <b>ordenação</b> (um lugar para cada coisa), <b>limpeza</b>, <b>padronização</b> (combinar o jeito) e <b>disciplina</b> (manter).','Comece tirando o que não se usa. Não dá para organizar o que não devia estar ali.'],
['Regra do “só um minutinho”','Nada fica no chão ou no corredor “por enquanto”. Se não tem endereço, crie um. Se ninguém quer, pergunte por que está ali.','Uma área marcada “aguardando decisão” evita a caixa eterna.'],
['Fechamento do turno','Dez minutos: devolver ao endereço, varrer, liberar corredores, anotar pendências. Quem chega recebe o estoque pronto.','“Deixei a rua B livre. Falta endereçar duas caixas da NF 4530.”']],
a:[{k:'o',q:'<b>Parte 1.</b> Coloque os 5S na ordem.',i:['Utilização: separar o que serve do que não serve','Ordenação: definir um lugar para cada coisa','Limpeza: limpar e cuidar do espaço','Padronização: combinar um jeito único','Disciplina: manter todos os dias'],e:'Só faz sentido arrumar depois de tirar o que não serve.'},{k:'d',q:'<b>Parte 2.</b> No fim do turno, há três caixas no corredor. Você já ia sair.',o:[['Deixo para o próximo turno.',0,'Ele não sabia de quem eram, e elas ficaram ali uma semana.'],['Aviso a liderança, endereço as que consigo e anoto a pendência, com o motivo.',1,'De manhã, a terceira caixa foi resolvida em dois minutos.'],['Empurro para trás da estante.',0,'Sumiram do corredor. E do inventário.']]}],f:ROT}],
[['O endereço A-02-3 indica:',['Preço','Rua A, estante 2, prateleira 3','Data','Tamanho'],1,0],['A peça que mais sai deve ficar:',['No fundo','No alto','Perto e na altura da mão','Na loja vizinha'],2,1],['Carga pesada fica:',['Embaixo','No alto','No corredor','Tanto faz'],0,1],['O primeiro passo do 5S é:',['Limpar','Pintar','Etiquetar','Separar o que serve do que não serve'],3,2],['Mudou a peça de lugar? É preciso:',['Avisar depois','Atualizar o registro na hora','Decorar','Nada'],1,0]],
['Cada peça com um lugar, cada lugar com um nome.','O que mais sai, mais perto.','Pesado embaixo, leve em cima.','Pilha a 50 cm da parede, saída e extintor livres.','Dez minutos no fim do turno.']);
LG('lg-expedicao','palma','Separação e expedição sem erro','FaBoxOpen','#f1b241','Do pedido à porta: a peça certa, no tamanho certo, para o lugar certo.',[
{t:'Separar é prometer',m:'Pedido certo',h:['O vestido vermelho que chegou azul',['Marina esperou seis dias pelo vestido vermelho. Era para o aniversário de casamento. Abriu a caixa com cuidado. Azul.','No galpão, o erro tinha durado dois segundos: duas peças parecidas, lado a lado, e uma pessoa cansada.','Quem separa nunca vê o rosto de quem abre a caixa. Mas está presente naquele momento, para o bem ou para o mal.'],'Como separar com método, para que o olho cansado não decida sozinho.','A equipe passou a conferir o código, e não a aparência. Marina recebeu o vermelho no dia seguinte, com um bilhete. Usou no aniversário e no do ano seguinte.','Leia o código. O olho engana.',[0],'Em cinco pedidos seguidos, confira código, cor e tamanho em voz baixa.'],c:[
['Pedido na mão','Separe sempre com a <b>lista</b>, física ou na tela. Nunca de memória. Marque cada item <b>depois</b> de pegar, e não antes.','“Era uma M ou uma G?” Se ficou a dúvida, volte à lista.'],
['Código, cor, tamanho, quantidade','Quatro pontos, sempre na mesma ordem. O <b>código</b> decide. A aparência só ajuda.','Dois azuis parecidos têm códigos bem diferentes.'],
['Uma rota inteligente','Organize a lista pela ordem dos endereços: rua A, depois B, depois C. Você anda menos e esquece menos.','Separar três pedidos juntos? Use caixas identificadas para não misturar.']],
a:[{k:'o',q:'Chegou um pedido de quatro peças. Coloque na ordem.',i:['Ler a lista e planejar a rota','Ir ao endereço e localizar o código','Conferir cor, tamanho e quantidade','Marcar o item na lista','Levar para a área de conferência'],e:'Marcar depois de pegar evita o item que ficou só na lista.'}],f:ROT},
{t:'Conferir e embalar',m:'Pacote perfeito',h:['A caixa que abriu no caminho',['A fita era curta, e a caixa, grande demais. Dentro, três peças dançavam. Na segunda curva, a tampa abriu.','A cliente recebeu duas. A terceira viajou sozinha até o fim da linha, no chão do caminhão.','A embalagem é a última pessoa da equipe a tocar na peça. Se ela falhar, o trabalho de todos os outros se perde no caminho.'],'Como fazer a dupla conferência e embalar com proteção e menos desperdício.','A peça perdida foi achada, lavada e entregue. A caixa grande virou três caixas menores. E a fita, agora, dá a volta inteira.','A embalagem termina o que todos começaram.',[0],'Balance suavemente a próxima caixa pronta. Se algo se mexe, falta ajuste.'],c:[
['Quatro olhos','Quem separa <b>não confere</b> o próprio pedido, sempre que houver outra pessoa. O cérebro vê o que espera ver.','Está sozinho? Faça uma pausa curta e confira de trás para a frente.'],
['Do tamanho certo','Caixa justa, peça dobrada, protegida e <b>seca</b>. Reaproveite caixas em bom estado, retirando as etiquetas antigas, para o pacote não ir parar no endereço errado.','Papel picado de caixas velhas protege tanto quanto plástico novo.'],
['Etiqueta que se lê','Destinatário, endereço, número do pedido e quantidade de volumes. Na <b>face maior</b>, sem dobrar na quina.','“Volume 1 de 2” avisa que falta mais um.']],
a:[{k:'c',q:'Esta embalagem está pronta para sair?',g:['Pronta','Precisa de ajuste'],i:[['Caixa justa, seca e com etiqueta na face maior',0],['Caixa reaproveitada com duas etiquetas de endereço',1],['Peças soltas em uma caixa grande',1],['Volume 1 de 2, com a nota do pedido',0],['Etiqueta dobrada na quina',1]],e:'A caixa precisa se explicar sozinha.'}],f:'Lei 12.305/2010 (reutilização de embalagens); '+ROT},
{t:'A hora de carregar',m:'Saída certa',h:['17h50, e o carro sai às 18h',['Faltam dez minutos. Há 14 volumes na área de expedição. O motorista já ligou o motor. Alguém grita: “Vai tudo, vai tudo!”.','Você olha a lista: são 13 volumes. Há um a mais. De quem é? Para onde vai?','Você tem dez minutos e duas opções. Uma parece rápida. A outra é.'],'Como fechar a expedição com segurança, mesmo contra o relógio.','O 14º volume era de outra rota. Ficou, foi identificado e saiu na manhã seguinte. O carro partiu às 18h02, com tudo certo.','Dois minutos de atraso. Zero viagem perdida.',[0,1],'Crie no chão áreas separadas por rota: um olhar deve bastar para saber o que vai aonde.'],c:[
['Área por destino','Separe os volumes prontos <b>por rota ou loja</b>, com identificação no chão ou na parede. Volume pronto sem destino visível é volume perdido.','Faixa verde: loja 1. Faixa amarela: loja 2.'],
['Último a entregar, primeiro a carregar','Carregue na ordem inversa das entregas. O que será entregue primeiro fica perto da porta.','Primeira parada na ponta. Última parada no fundo.'],
['Conferência de saída','Conte com o motorista: volumes, notas e destino. Os dois assinam. A partir dali, a responsabilidade está combinada.','“São 13 volumes, 4 lojas, 4 notas. Confere?”']],
a:[{k:'d',q:'<b>Parte 1.</b> Há 14 volumes, e a lista diz 13. O motorista quer sair.',o:[['Mando os 14. Melhor sobrar do que faltar.',0,'Um foi para a loja errada e demorou uma semana para voltar.'],['Leio as etiquetas, acho o que não é desta rota e separo.',1,'Levou um minuto. O volume era da rota da manhã.'],['Tiro um qualquer.',0,'Era justamente o que a loja mais esperava.']]},{k:'o',q:'<b>Parte 2.</b> As entregas serão nesta ordem: Botafogo, Laranjeiras, Niterói. Em que ordem você carrega?',i:['Niterói (última entrega)','Laranjeiras','Botafogo (primeira entrega)'],e:'O que sai primeiro entra por último e fica perto da porta.'}],f:ROT}],
[['Ao separar, o que decide é:',['A aparência','O código','A memória','A cor da caixa'],1,0],['Quem confere o pedido deve ser, se possível:',['Quem separou','O motorista','Outra pessoa','O cliente'],2,1],['Caixa reaproveitada exige:',['Retirar as etiquetas antigas','Duas fitas','Tinta','Nada'],0,1],['A primeira entrega é carregada:',['Primeiro','No meio','Tanto faz','Por último'],3,2],['Sobrou um volume na saída. Você:',['Manda junto','Descobre a rota pela etiqueta e separa','Esconde','Abre'],1,2]],
['Código, cor, tamanho, quantidade.','Marque depois de pegar.','Quem separa não confere.','Etiqueta na face maior, sem as antigas.','Última entrega entra primeiro.']);
LG('lg-inventario','tecidos','Inventário e controle de perdas','FaClipboardList','#b99678','Contar com método e descobrir por que os números não batem.',[
{t:'O número e a prateleira',m:'Contagem honesta',h:['O sistema dizia 8. A prateleira dizia 5',['A loja viu no sistema: oito saias. Vendeu seis pelo telefone. No estoque, havia cinco.','Três clientes receberam uma ligação com um pedido de desculpas. O erro não estava na venda. Estava em um número em que todos acreditavam.','Estoque é uma promessa escrita. Cada vez que o número está errado, alguém promete o que não tem.'],'Por que contar e quais são os tipos de inventário.','A contagem daquela semana corrigiu 41 números. As ligações de desculpas pararam. Ninguém comemorou, mas o telefone ficou mais leve.','Número errado é promessa quebrada.',[0],'Escolha cinco itens e compare agora o sistema com a prateleira.'],c:[
['Para que serve','Inventário é comparar <b>o que o sistema diz</b> com <b>o que existe</b>. Serve para corrigir, descobrir causas e decidir melhor. Não é caça a culpados.','Diferença é uma pergunta: “o que aconteceu aqui?”.'],
['Geral e cíclico','<b>Geral:</b> conta tudo de uma vez, com o movimento parado. <b>Cíclico:</b> conta uma parte por dia ou por semana, sem parar. Quem faz bem o cíclico sofre pouco no geral.','Os itens que mais saem merecem ser contados com mais frequência.'],
['Acuracidade','É o quanto o estoque está certo: <b>itens corretos ÷ itens contados × 100</b>. Acompanhe todo mês, para ver se melhora.','Contou 200 itens, 190 bateram: 95% de acuracidade.']],
a:[{k:'x',q:'Foram contados <b>50 itens</b>. Em <b>46</b>, o sistema e a prateleira bateram. Qual é a acuracidade? Digite o número, em %.',t:[['Itens contados','Itens corretos','Acuracidade'],['50','46','?']],r:['92','92%'],alvo:[1,2],v:'92%',dica:'Divida os itens corretos pelos contados e multiplique por 100.',e:'46 ÷ 50 = 0,92, ou 92%. Agora, a pergunta importante: o que houve com os outros quatro?'}],f:ROT},
{t:'Contar direito',m:'Dupla afinada',h:['Contaram três vezes. Deu três números',['Primeira contagem: 118. Segunda: 121. Terceira: 119. Às dez da noite, alguém disse: “Põe 120 e vamos embora”.','Ninguém tinha má intenção. Mas havia peças sendo vendidas durante a contagem, duas pessoas contando a mesma arara e outra que ninguém contou.','Contar é fácil. Difícil é garantir que cada peça seja contada uma vez, e só uma.'],'Como preparar, contar em dupla e recontar só o que precisa.','No inventário seguinte, prepararam antes, dividiram por endereço e marcaram o que já tinha sido contado. Terminaram às sete, com um número só.','Cada peça, uma vez. Só uma.',[0],'Treine com um colega: contem a mesma prateleira separadamente e comparem.'],c:[
['Preparar é metade','Arrume, etiquete, registre pendências e devolva o que está fora do lugar. <b>Pare as entradas e saídas</b> da área durante a contagem.','Conserto, empréstimo e troca sem registro são os campeões de diferença.'],
['Em dupla, às cegas','Um conta, o outro anota. <b>Não olhe</b> o número do sistema antes: quem sabe o que “deveria dar” tende a achar o que procura.','Folha com o endereço e o item, sem a quantidade esperada.'],
['Marque o que já foi','Use um adesivo por prateleira contada. Recontagem é feita <b>por outra dupla</b> e só onde houve diferença.','Adesivo verde: contado. Amarelo: recontar.']],
a:[{k:'o',q:'Coloque o inventário na ordem.',i:['Arrumar, etiquetar e registrar pendências','Parar as entradas e saídas da área','Contar em dupla, sem ver o número do sistema','Recontar com outra dupla onde houve diferença','Ajustar o sistema, com autorização, e investigar a causa'],e:'Ajustar sem investigar é garantir a mesma diferença no mês que vem.'}],f:ROT},
{t:'De onde vem a perda',m:'Detetive de processos',h:['“Alguém está levando”',['Faltavam nove bolsas. A frase correu o galpão em uma hora: “Alguém está levando”. Os olhares mudaram. Um novato, que tinha entrado naquele mês, parou de almoçar com os outros.','Você tem o registro nas mãos. Nove bolsas, todas do mesmo modelo, todas da mesma semana.','Antes de procurar uma pessoa, você decide procurar um padrão.'],'Como investigar uma diferença com método e respeito. O caso é seu.','As nove bolsas estavam em outra loja, com nota emitida e recebimento nunca confirmado. O novato recebeu um pedido de desculpas. A regra de confirmação nasceu ali.','Procure o padrão antes da pessoa.',[0,1],'Pegue a última diferença do seu setor e pergunte “por quê?” cinco vezes.'],c:[
['As causas mais comuns','Erro no <b>recebimento</b>, <b>transferência não confirmada</b>, <b>etiqueta trocada</b>, <b>avaria sem registro</b>, <b>troca mal lançada</b> e <b>furto</b>. Investigue nessa ordem.','Transferência sem confirmação: a peça existe, mas ninguém sabe onde.'],
['Os cinco porquês','Pergunte “por quê?” até chegar a uma causa que dê para corrigir. Cinco é uma referência.','Faltou bolsa. Por quê? Não foi confirmada. Por quê? Não há prazo para confirmar. Achou.'],
['Suspeita não se espalha','Acusar sem prova é injusto e pode ser <b>calúnia</b> e <b>assédio</b>. Se houver fato concreto, leve só à liderança ou à Ouvidoria.','“Vamos olhar os registros” é a frase certa quando o boato começa.']],
a:[{k:'d',q:'<b>Parte 1.</b> O boato aponta para o novato. O que você faz?',o:[['Fico de olho nele.',0,'Ele percebeu, pediu demissão, e as bolsas continuaram sumidas.'],['Digo que ainda não há fato sobre ninguém e proponho conferir notas e transferências.',1,'O grupo parou. E apareceu uma transferência sem confirmação.'],['Concordo, para não criar clima.',0,'O clima já estava criado. Contra um inocente.']]},{k:'c',q:'<b>Parte 2.</b> É causa de processo ou acusação?',g:['Causa','Acusação'],i:[['Transferência sem confirmação',0],['“O novato anda estranho”',1],['Etiqueta trocada na triagem',0],['“Certeza que foi o turno da noite”',1]],e:'Causa se corrige. Acusação só machuca.'}],f:'Código Penal, art. 138; '+ROT}],
[['Inventário serve para:',['Achar culpados','Comparar o sistema com o que existe','Fazer promoção','Trocar etiquetas'],1,0],['Na contagem às cegas, a dupla:',['Usa venda nos olhos','Conta sem anotar','Não vê o número do sistema','Conta no escuro'],2,1],['De 100 itens, 95 bateram. A acuracidade é:',['95%','5%','100%','195%'],0,0],['Ao surgir uma diferença, primeiro procure:',['O novato','O turno da noite','Um suspeito','Um padrão no processo'],3,2],['Depois de ajustar o sistema, é preciso:',['Esquecer','Investigar a causa','Contar tudo de novo','Trocar a equipe'],1,1]],
['Número errado é promessa quebrada.','Conte em dupla e sem ver o sistema.','Cada peça, uma vez.','Procure o padrão antes da pessoa.','Acuracidade = corretos ÷ contados × 100.']);
LG('lg-cargas','flor','Movimentação de cargas e ergonomia','FaDolly','#acb586','Levantar, empurrar e transportar sem machucar o corpo (NR-11 e NR-17).',[
{t:'A coluna não avisa duas vezes',m:'Coluna protegida',h:['Era só mais uma caixa',['Vagner levantava caixas havia doze anos. Era o mais forte da turma e tinha orgulho disso. “Deixa que eu pego”, era a frase dele.','A caixa daquele dia nem era pesada. Ele se curvou, virou o corpo e sentiu um choque descer pela perna. Ficou parado, sem conseguir respirar direito.','A coluna não quebrou por causa daquela caixa. Quebrou por causa de todas as outras. Aquela só apresentou a conta.'],'O que diz a lei sobre peso e como levantar uma carga protegendo o corpo.','Vagner voltou depois de um tempo, com uma nova frase: “Pega de lá que eu pego de cá”. E ensinou os mais novos a fazer uma pergunta antes de cada caixa.','Força impressiona. Técnica dura.',[0],'Hoje, antes de cada caixa, pergunte: dá para usar o carrinho ou chamar alguém?'],c:[
['Quanto se pode carregar?','A <b>NR-17</b> não traz um número mágico: ela proíbe exigir ou admitir carga que <b>comprometa a saúde</b>. A CLT fala em até 60 kg para homens e, para mulheres e menores, 20 kg em trabalho contínuo e 25 kg ocasional. Esses números são <b>teto legal, e não recomendação</b>.','Especialistas defendem algo perto de 25 kg como referência, em condições ideais.'],
['Antes de levantar','Pergunte: <b>quanto pesa? Para onde vai? O caminho está livre? Preciso de ajuda?</b> Teste o peso, inclinando a caixa de leve.','Caixa grande e leve também atrapalha, porque tampa a visão.'],
['A técnica','Pés afastados, um pouco à frente do outro. <b>Dobre os joelhos</b>, pegue firme, carga <b>junto ao corpo</b>, suba com as pernas. Para virar, <b>mova os pés</b>, e não a cintura.','Imagine que a caixa e a barriga são amigas: sempre juntas.'],
['Dor é aviso','Formigamento, dor que não passa ou perda de força pedem avaliação de saúde. Avise a liderança e o RH cedo. O posto de trabalho pode ser ajustado.','“Dói, mas eu aguento” é como a história de Vagner começou.']],
a:[{k:'o',q:'Coloque o levantamento na ordem.',i:['Testar o peso e olhar o caminho','Posicionar os pés, afastados','Dobrar os joelhos e pegar firme','Subir com as pernas, com a carga junto ao corpo','Virar movendo os pés'],e:'As pernas são mais fortes do que as costas. Deixe o trabalho com elas.'}],f:'NR-17, item 17.5; CLT, arts. 198 e 390'},
{t:'Carrinho, paleteira e empilhadeira',m:'Roda amiga',h:['“Eu sei dirigir, eu consigo”',['O operador da empilhadeira faltou. O caminhão esperava. Um colega de boa vontade subiu: “Eu tenho carteira de carro. É a mesma coisa”.','Não é. A empilhadeira vira pela traseira, pesa mais do que parece e tomba de um jeito que não dá tempo de pular.','Ele só encostou em uma estante. Ela balançou, pensou por um segundo e resolveu ficar de pé. Ninguém falou nada por alguns instantes.'],'O que usar em cada caso, quem pode operar e como empilhar com segurança.','O caminhão esperou mais uma hora, até chegar alguém treinado. Foi a hora mais bem gasta do mês.','Boa vontade não substitui treinamento.',[0],'Verifique o carrinho que você usa: rodas, freio e alças estão em bom estado?'],c:[
['Carrinho e paleteira manual','Prefira <b>empurrar</b> a puxar. Não passe da capacidade. Carga abaixo da linha dos olhos, para você enxergar. Devagar em rampa e em curva.','Pé debaixo da paleteira, nunca. Use calçado de segurança.'],
['Equipamento motorizado','Empilhadeira e paleteira elétrica só podem ser operadas por quem recebeu <b>treinamento específico</b> da empresa e usa <b>cartão de identificação</b> com nome e foto (NR-11). O cartão vale um ano e depende de exame de saúde.','CNH de carro não vale como treinamento de empilhadeira.'],
['Empilhar com juízo','Pesado embaixo, caixas alinhadas e <b>amarradas</b> como tijolos. Pilha a pelo menos <b>50 cm</b> da parede, sem cobrir extintor, luz ou saída.','Se a pilha é mais alta do que você, peça avaliação.'],
['Pedestre também cuida','Não passe atrás nem embaixo de carga suspensa. Faça contato visual com o operador antes de cruzar. Nada de carona.','Só atravesse depois que ele viu você.']],
a:[{k:'c',q:'Pode ou não pode?',g:['Pode','Não pode'],i:[['Empurrar o carrinho com a visão livre',0],['Operar a empilhadeira “só um pouquinho”, sem treinamento',1],['Empilhar com as caixas amarradas',0],['Pegar carona na paleteira',1],['Encostar a pilha na parede, tampando o extintor',1]],e:'Se depende de sorte, não pode.'}],f:'NR-11, itens 11.1.5, 11.1.6 e 11.3; NR-17'},
{t:'O corpo no dia inteiro',m:'Ritmo saudável',h:['Quarenta caixas até o meio-dia',['Chegaram 40 caixas, de uns 18 kg cada. São você e a Neide. O carrinho está do outro lado do galpão, com uma roda travada. “Vamos na mão mesmo, é rapidinho.”','Você faz a conta: 40 caixas, 18 quilos. São 720 quilos. Dá 360 para cada um, antes do almoço.','Dá para fazer. A pergunta é outra: dá para fazer isso todos os dias, e ainda pegar o filho no colo aos sábados?'],'Como organizar o esforço ao longo do dia. A manhã está nas suas mãos.','Vocês perderam oito minutos buscando outro carrinho. Terminaram antes do meio-dia, conversando. No sábado, o filho pediu colo. E ganhou.','O trabalho leva a sua força. Não pode levar a sua saúde.',[0,1],'Registre um pedido de conserto ou melhoria que facilite o esforço da equipe.'],c:[
['Divida para durar','Alterne tarefas pesadas e leves, reveze com o colega e faça <b>pausas curtas</b>. Dez minutos de descanso rendem mais do que uma tarde de dor.','Meia hora na carga, meia hora na etiqueta.'],
['Arrume o caminho','Encoste o carro mais perto, eleve a carga do chão, use mesa ou bancada. Mudar o lugar da caixa custa menos do que tratar a coluna.','Uma caixa a 40 cm do chão já poupa metade do agachamento.'],
['Aquecer e beber água','Alguns minutos de movimento leve antes de começar e água ao longo do dia ajudam o corpo. Calor forte pede pausa em lugar fresco.','Sede já é sinal de atraso.'],
['Comunique o que não dá','Equipamento quebrado, carga pesada demais, equipe incompleta: avise e registre. É direito seu, e dever de quem lidera resolver.','“Precisamos de outro carrinho antes de começar. O nosso está com a roda travada.”']],
a:[{k:'d',q:'<b>Parte 1.</b> O carrinho está travado. O que você faz?',o:[['Vamos na mão. É rapidinho.',0,'Na 25ª caixa, a Neide sentiu as costas. O “rapidinho” durou três semanas.'],['Aviso a liderança, busco outro carrinho e registro o conserto.',1,'Oito minutos de espera. Nenhuma dor.'],['Uso assim mesmo, forçando.',0,'A roda soltou, e a carga caiu no pé de alguém.']]},{k:'c',q:'<b>Parte 2.</b> Isso protege ou desgasta o corpo?',g:['Protege','Desgasta'],i:[['Revezar com a Neide a cada dez caixas',0],['Girar a cintura para colocar no carrinho',1],['Encostar o carro mais perto da porta',0],['Pular a pausa para acabar logo',1]],e:'Pequenas escolhas, repetidas quarenta vezes, fazem toda a diferença.'}],f:'NR-17; NR-1 (gerenciamento de riscos)'}],
[['A NR-17 sobre peso diz que:',['Vale sempre 60 kg','Não pode exigir carga que comprometa a saúde','Cada um decide','Só importa a altura'],1,0],['Para virar com a carga, mova:',['A cintura','O pescoço','Os pés','Os braços'],2,0],['Quem pode operar empilhadeira?',['Quem tem treinamento específico e cartão','Quem tem CNH','O mais antigo','Qualquer um, se for rápido'],0,1],['A pilha deve ficar da parede a pelo menos:',['5 cm','10 cm','Encostada','50 cm'],3,1],['Carrinho quebrado. Você:',['Força','Avisa, busca outro e registra','Leva tudo na mão','Esconde'],1,2]],
['Joelhos dobrados, carga junto ao corpo.','Vire com os pés, não com a cintura.','Empilhadeira: só com treinamento e cartão.','Pilha a 50 cm da parede.','Dor que não passa: avise cedo.']);
LG('lg-seguranca','palma','Segurança no galpão','FaHardHat','#cb4f36','EPI, escadas e prevenção de incêndio em um lugar cheio de papel e tecido.',[
{t:'Olhos de galpão',m:'Radar de risco',h:['Um lugar feito de coisas que queimam',['Papelão, tecido, plástico, linha. Olhe em volta: quase tudo no galpão pega fogo. E, no meio de tudo, uma tomada com três aparelhos e um fio descascado.','Sandro passava por ela todos os dias. Um dia, sentiu um cheiro de queimado bem fraco. Parou. Ninguém mais tinha sentido.','O fio estava quente. Mais uma tarde, e aquele cheiro fraco teria virado notícia.'],'Como fazer uma ronda rápida e reconhecer os principais riscos do galpão.','Sandro desligou, isolou e avisou. O eletricista disse uma frase que ele não esqueceu: “Você chegou uma hora antes do problema”.','Quem repara no pequeno evita o grande.',[0],'Faça uma ronda de cinco minutos e registre três pontos para corrigir.'],c:[
['A ronda dos cinco','<b>Saídas</b> livres, <b>extintores</b> visíveis, <b>fios</b> em ordem, <b>pilhas</b> firmes, <b>piso</b> seco. Cinco pontos, cinco minutos, todos os dias.','Faça sempre no mesmo horário. Vira hábito.'],
['EPI: o que usar','Calçado de segurança, luva, óculos ou máscara, conforme a tarefa. A empresa fornece <b>de graça</b>, com Certificado de Aprovação (CA). Você usa, conserva e avisa quando estraga (NR-6).','Luva rasgada é igual a luva nenhuma.'],
['EPI é a última barreira','Primeiro, tenta-se eliminar o risco: prender o fio, tirar a caixa do caminho, consertar a escada. O EPI protege do que sobrou.','Capacete não conserta prateleira solta.']],
a:[{k:'h',s:'estoque',q:'Toque nos 5 perigos deste estoque.',e:'Agora faça a mesma ronda no lugar em que você trabalha.'}],f:'NR-1; NR-6; NR-23'},
{t:'Escada e altura',m:'Pé firme',h:['A cadeira de rodinhas',['Era só pegar uma caixa na prateleira de cima. A escada estava longe. A cadeira de rodinhas, bem ali.','Nando subiu. Esticou o braço. A cadeira fez o que cadeiras de rodinhas fazem.','Ele caiu de menos de um metro. Fraturou o punho e ficou semanas sem conseguir abotoar a camisa. “Se eu tivesse andado dez passos até a escada…”, ele diz até hoje.'],'Como usar a escada com segurança e quando o trabalho em altura exige mais do que cuidado.','A cadeira foi para o escritório. A escada ganhou um lugar fixo, a poucos passos de cada corredor. Ninguém mais precisou escolher entre o perto e o certo.','Dez passos evitam seis semanas.',[0],'Confira a escada do setor: degraus, sapatas, trava e lugar de guardar.'],c:[
['Antes de subir','Olhe <b>degraus, sapatas de borracha e trava</b>. Piso firme e seco. Escada aberta por completo. Está com defeito? Retire de uso e identifique.','Etiqueta: “NÃO USAR, degrau solto, 12/03”.'],
['Na subida','De frente para a escada, com <b>três pontos de apoio</b> (dois pés e uma mão, ou duas mãos e um pé). Não suba no último degrau nem se estique: desça e mude a escada de lugar.','A fivela do cinto não deve passar da lateral da escada.'],
['Quem ajuda, ajuda','Peça a alguém para segurar e receber as peças. Não suba carregando caixa pesada.','“Sobe você, eu passo a caixa e recebo a outra.”'],
['Acima de 2 metros','Trabalho acima de <b>2 metros</b>, com risco de queda, segue a <b>NR-35</b>: exige treinamento, autorização e proteção contra queda. Não improvise.','Pallet na empilhadeira não é elevador de gente.']],
a:[{k:'c',q:'Seguro ou inseguro?',g:['Seguro','Inseguro'],i:[['Subir na estante, porque é rápido',1],['Descer e mudar a escada de lugar',0],['Ficar no último degrau para alcançar',1],['Pedir a um colega para segurar',0],['Subir em pallet erguido pela empilhadeira',1]],e:'Improviso em altura quase sempre termina no chão.'}],f:'NR-35 (trabalho em altura); NR-1'},
{t:'Quando o alarme é de verdade',m:'Brigadista do dia a dia',h:['Fumaça na rua C',['São 15h20. Alguém grita “fumaça!”. Você olha: um fio fino subindo entre duas pilhas de papelão, na rua C. Há nove pessoas no galpão.','Alguém corre para buscar um balde. Outro pega o celular para filmar. Uma pessoa trava, no meio do corredor.','Você sabe onde está o extintor e onde fica a saída. É hora de usar o que aprendeu, na ordem certa.'],'O que fazer nos primeiros minutos de um incêndio. As decisões são suas.','Todos saíram em menos de dois minutos. O fogo ficou em uma pilha só, porque os corredores estavam livres. Uma caixa fora do lugar teria mudado essa frase.','Primeiro as pessoas. O resto se compra de novo.',[0,1],'Combine com a equipe o ponto de encontro fora do galpão. Todos sabem onde é?'],c:[
['Alerta, saída, 193','<b>Avise a todos</b>, desligue a energia se for seguro, <b>conduza para a saída</b> e ligue para os <b>Bombeiros: 193</b>. Diga o endereço, o que está queimando e se há alguém lá dentro.','Não use elevador. Ninguém volta para buscar celular.'],
['Extintor: só com três condições','Você foi <b>treinado</b>, o fogo é <b>pequeno</b> e há <b>saída atrás de você</b>. Se faltar uma, saia. Puxe o pino, aponte para a <b>base</b> do fogo, aperte e varra de um lado para o outro.','Água, só em papel, madeira e tecido. Nunca em equipamento elétrico.'],
['Fumaça mata antes do fogo','Abaixe-se: perto do chão, o ar é melhor. Cubra o nariz e a boca. Toque na porta com as costas da mão antes de abrir: se estiver quente, procure outra saída.','Quem está no meio da fumaça perde a direção em segundos.'],
['Prevenção é todo dia','Nada de cigarro, vela ou aquecedor. Tomada sem “benjamim”. Papelão retirado com frequência. Corredor livre é o melhor equipamento contra incêndio que existe.','Lâmpada quente longe do tecido.']],
a:[{k:'d',q:'<b>Parte 1.</b> O fogo já passa de uma pilha para a outra. O que você faz?',o:[['Pego o extintor e enfrento sozinho.',0,'O fogo já era maior do que o extintor. A fumaça fechou o caminho de volta.'],['Alerto todos, conduzo para a saída, confiro se alguém ficou, se for seguro, e ligo 193.',1,'Nove pessoas do lado de fora. Contadas uma a uma.'],['Tento salvar as caixas mais caras.',0,'Nenhuma caixa vale o que você arriscou.']]},{k:'c',q:'<b>Parte 2.</b> Este extintor serve? O de <b>água</b> pode ser usado em:',g:['Pode','Não pode'],i:[['Papelão',0],['Quadro elétrico ligado',1],['Tecido',0],['Computador na tomada',1],['Madeira de pallet',0]],e:'Água conduz eletricidade. Em equipamento elétrico, use o tipo indicado no próprio extintor, se for treinado.'}],f:'NR-23 (proteção contra incêndios); Corpo de Bombeiros, 193'}],
[['EPI danificado deve ser:',['Usado com cuidado','Trocado, avisando a empresa','Emprestado','Consertado em casa'],1,0],['Para alcançar mais longe na escada:',['Estique-se','Suba no último degrau','Desça e mude a escada de lugar','Use uma cadeira'],2,1],['Usar o extintor exige:',['Treinamento, fogo pequeno e saída atrás','Só coragem','Fogo grande','Estar sozinho'],0,2],['Água em equipamento elétrico:',['Pode, se for pouca','Sempre','Só à noite','Nunca'],3,2],['Trabalho acima de 2 m com risco de queda segue a:',['NR-5','NR-35','NR-17','NR-24'],1,1]],
['Saída, extintor, fio, pilha, piso: cinco minutos por dia.','Três pontos de apoio na escada.','Acima de 2 metros: NR-35.','Bombeiros: 193.','Primeiro as pessoas.']);
LG('lg-transporte','preto','Transporte e entrega','FaTruck','#5f7254','Rota, documentos e cuidado com a peça até a mão de quem espera.',[
{t:'Antes de ligar o motor',m:'Partida segura',h:['A nota que ficou na mesa',['O carro saiu às 7h, para aproveitar o trânsito bom. Às 8h20, uma fiscalização. “A nota da carga, por favor.” Rogério procurou no banco, no porta-luvas, na prancheta.','A nota estava na mesa do galpão. A mercadoria era da empresa e ia para uma loja da mesma empresa. Sem documento, isso não fazia diferença nenhuma.','Foram duas horas parado. A loja abriu com metade da vitrine. Tudo por causa de uma folha.'],'O que conferir antes de sair: carga, documentos e veículo.','Rogério colou um lembrete no painel: “Nota, carga, carro, rota”. Quatro palavras, trinta segundos. Nunca mais voltou para buscar papel.','Trinta segundos na saída valem duas horas na estrada.',[0],'Crie o seu lembrete de partida e cole onde você vê antes de ligar o carro.'],c:[
['Documentos da carga','Mercadoria em trânsito precisa de <b>documento fiscal</b>, em geral a nota fiscal eletrônica, com o DANFE acompanhando, <b>inclusive entre unidades da mesma empresa</b>. Na dúvida, confirme com o setor fiscal antes de sair.','Transferência entre CD e loja também viaja com nota.'],
['Documentos do motorista e do carro','CNH válida e da categoria certa, documento do veículo e telefone de emergência. Avise a empresa se a CNH estiver perto de vencer.','Uma foto da data de validade no calendário do celular resolve.'],
['Volta em torno do carro','<b>Pneus, luzes, freio, água, óleo, combustível, limpadores, extintor, se houver, e estepe.</b> Achou um defeito? Registre e não saia se houver risco.','Freio com barulho não é para “ver depois”.'],
['Carga bem presa','Peso distribuído, pesado embaixo, nada solto, visão traseira livre. Peças protegidas de sol, chuva e sujeira.','Arara dentro do carro também precisa de trava.']],
a:[{k:'c',q:'Pode sair?',g:['Pode sair','Precisa resolver antes'],i:[['Nota no painel, carga presa, luzes ok',0],['Carga da própria empresa, sem documento',1],['Pneu careca, “só até ali”',1],['CNH vencida na semana passada',1],['Rota planejada e celular no suporte',0]],e:'O que impede a viagem na saída impede um problema maior no caminho.'}],f:'Código de Trânsito Brasileiro; legislação estadual do ICMS. Confirme com o setor fiscal'},
{t:'No caminho',m:'Direção consciente',h:['“Onde você está?”',['A mensagem piscou no painel. Era a loja: “Onde você está?”. Fábio conhecia aquela rua de olhos fechados. Foi só uma olhada.','A 60 km por hora, em três segundos olhando para a tela, o carro anda 50 metros às cegas. É meio quarteirão.','No fim do meio quarteirão, uma senhora começava a atravessar. O freio cantou. Ela levou a mão ao peito. Ele também.'],'Como dirigir de forma preventiva e planejar a rota sem correr.','Fábio parou o carro, respirou e ligou para a loja: “Chego em vinte minutos. Quando estou dirigindo, eu não respondo, tá?”. A loja respondeu com um coração.','Nenhuma mensagem vale meio quarteirão às cegas.',[0],'Avise lojas e colegas: enquanto você dirige, a resposta vem na próxima parada.'],c:[
['Celular só parado','Segurar ou manusear o celular ao volante é infração <b>gravíssima</b>. Coloque a rota antes de sair, use suporte e responda só com o carro estacionado.','“Estou dirigindo, respondo já” pode ser mensagem automática.'],
['Rota com inteligência','Agrupe entregas por região, considere trânsito e horário de recebimento e deixe uma <b>folga</b>. Rota sem folga vira pressa.','Loja que só recebe até as 10h vai para o começo da lista.'],
['Direção preventiva','Distância do carro da frente, cinto sempre, velocidade da via, atenção a pedestre, ciclista e moto. Cansaço e álcool não combinam com volante.','Sono? Pare em local seguro e avise. Entrega espera. Você, não.'],
['Se algo acontecer','Pare, sinalize, veja se há feridos, ligue <b>192, 193 ou 190</b> e avise a empresa. Não discuta. Fotografe e registre. Em assalto, <b>não reaja</b>.','A carga tem valor. A sua vida não tem preço.']],
a:[{k:'d',q:'Você está atrasado, e a loja manda a terceira mensagem perguntando onde você está.',o:[['Respondo rápido no semáforo.',0,'O sinal abriu, a moto passou pela direita, e por pouco não houve um acidente.'],['Paro em um local permitido, aviso a nova previsão e sigo no limite da via.',1,'A loja se organizou. Você chegou doze minutos depois. Inteiro.'],['Acelero para compensar.',0,'Ganhou dois minutos. E uma multa.']]}],f:'Lei 9.503/1997 (Código de Trânsito Brasileiro), arts. 29 e 252'},
{t:'A entrega é uma visita',m:'Entrega nota dez',h:['O rosto da empresa usa boné',['Para a loja de Laranjeiras, a logística tem um nome: Cícero. Para a cliente do segundo andar, a marca inteira é aquele homem que tocou a campainha, sorriu e limpou o pé antes de entrar.','Hoje, há um problema. A caixa da cliente está amassada. Ela já abriu a porta, e está com um sorriso de quem esperou a semana toda.','O próximo minuto é seu.'],'Como entregar com cuidado, colher a confirmação e resolver problemas na porta.','Ela abriu a caixa com Cícero. A peça estava perfeita. Se não estivesse, já haveria um registro. Ela fechou a porta dizendo: “Que gente boa”. Falava da empresa.','Você entrega a peça. E entrega a marca.',[0,1],'Na próxima entrega, diga o seu nome e confira os volumes junto com quem recebe.'],c:[
['Chegar bem','Estacione em local permitido, apresente-se com nome e empresa e trate cada pessoa com respeito. Não entre na casa sem convite.','“Boa tarde! Cícero, da Oficina Muda. Entrega para a dona Lúcia.”'],
['Confirmar a entrega','Confira <b>endereço, nome, volumes</b> e colha <b>nome legível, assinatura, data e hora</b>. Não deixe com vizinho sem autorização. Não fotografe pessoas nem documentos sem necessidade.','“Entregue a Lúcia Prado, 14h32, 2 volumes.”'],
['Deu problema?','Fale a verdade, abra junto, fotografe a <b>embalagem</b>, registre e diga o próximo passo. Não prometa o que não depende de você.','“A caixa amassou. Vamos conferir juntos? Se houver algo, eu registro agora.”'],
['Prestar contas na volta','Devolva canhotos, relate ocorrências, informe o que não foi entregue e o motivo. Guarde o que voltou no lugar certo.','“Duas não entregues: uma ausente, outra com o endereço incompleto.”']],
a:[{k:'d',q:'<b>Parte 1.</b> A caixa está amassada. O que você diz?',o:[['“Assina aqui, por favor”, sem comentar.',0,'Ela viu depois. E nunca mais confiou na entrega.'],['“A caixa amassou no caminho. Podemos abrir juntos? Se houver algo, já registro.”',1,'A peça estava ótima. E ela elogiou a sinceridade.'],['“A culpa é de quem embalou.”',0,'Para ela, vocês são a mesma empresa.']]},{k:'o',q:'<b>Parte 2.</b> Coloque a entrega na ordem.',i:['Apresentar-se e confirmar o nome','Conferir os volumes junto','Colher nome, assinatura, data e hora','Agradecer e se despedir','Registrar a entrega e as ocorrências'],e:'Cuidado do primeiro “boa tarde” até o último registro.'}],f:'Lei 13.709/2018 (LGPD); '+ROT}],
[['Transferência entre unidades da mesma empresa viaja:',['Sem documento','Com documento fiscal','Com bilhete','Só à noite'],1,0],['Ao volante, o celular:',['Pode, se for rápido','Pode no semáforo','Só com o carro estacionado','Pode na mão, em via lenta'],2,1],['Uma boa rota tem:',['Folga e agrupamento por região','Só pressa','Ordem de chegada dos pedidos','Nenhum plano'],0,1],['A caixa amassou. Você:',['Esconde','Culpa quem embalou','Deixa na porta','Fala a verdade, abre junto e registra'],3,2],['Em caso de assalto:',['Acelere','Não reaja','Discuta','Persiga'],1,1]],
['Nota, carga, carro, rota.','Celular só com o carro parado.','Deixe folga na rota.','Nome, assinatura, data e hora.','Você entrega a peça e a marca.']);
LG('lg-reversa','flor','Logística reversa e circular','FaRecycle','#acb586','Devoluções, retalhos e embalagens que voltam a ter valor.',[
{t:'O caminho de volta',m:'Volta com valor',h:['A caixa das devoluções esquecidas',['No canto do galpão, havia uma caixa com um “D” escrito à caneta. Ninguém sabia desde quando. Dentro, 23 peças devolvidas, amassadas umas sobre as outras.','Dezenove estavam perfeitas. Tinham sido devolvidas por tamanho, por cor, por arrependimento. Esperavam havia meses por alguém que olhasse para elas.','A empresa tinha pago para levar, para trazer e, agora, para esquecer. A volta merece o mesmo cuidado da ida.'],'O que é logística reversa e como dar destino rápido ao que volta.','As 19 peças foram vendidas em duas semanas. A caixa ganhou um nome de verdade, um responsável e um prazo: 48 horas.','Peça parada na volta é venda esperando.',[0],'Encontre a “caixa D” do seu setor. O que está lá há mais tempo?'],c:[
['O que é logística reversa','É o caminho do cliente ou da loja <b>de volta</b> para a empresa: devoluções, trocas, defeitos, embalagens e materiais. A Lei 12.305/2010 trata do tema na política de resíduos.','Na moda circular, a volta não é o fim. É a matéria-prima.'],
['As quatro perguntas','<b>De onde veio? Por que voltou? Em que estado está? Para onde vai?</b> Com as quatro respostas, a peça anda.','“Loja 2, tamanho errado, perfeita, volta à venda.”'],
['Prazo para decidir','Defina um prazo curto, como 48 horas, para dar destino. E registre no sistema: peça devolvida sem registro existe, mas ninguém pode vender.','Área de devolução cheia é sinal de decisão atrasada.'],
['O motivo ensina','Anote os motivos e leve à equipe. Muitas devoluções por tamanho? Talvez a tabela de medidas esteja errada.','Cinco voltas da mesma calça contam uma história.']],
a:[{k:'p',q:'Ligue a situação ao destino.',i:[['Devolvida por tamanho, perfeita','Volta à venda'],['Devolvida com a costura aberta','Reparo no ateliê'],['Defeito igual em cinco peças','Avisar o fornecedor e a qualidade'],['Tecido bom, peça sem conserto','Transformação ou retalho']],e:'Cada volta tem um próximo passo. Nenhuma tem a gaveta.'}],f:'Lei 12.305/2010 (Política Nacional de Resíduos Sólidos)'},
{t:'Retalho tem endereço',m:'Tecido com futuro',h:['O saco que valia uma coleção',['O saco estava pronto para a coleta. Era pesado, úmido e misturado: jeans, malha, linha e um copo de café. Um designer pediu para olhar.','Dava para ver que ali havia tecido bom. Dava para ver também que não servia mais: o café tinha chegado antes dele.','O que transforma retalho em lixo não é o tamanho. É a mistura, a umidade e a falta de um lugar.'],'Como separar, guardar e movimentar retalhos para que o ateliê possa usá-los.','No mês seguinte, o designer recebeu quatro caixas: secas, separadas por tecido, com uma amostra presa do lado de fora. Dali saíram 30 bolsas.','Retalho seco e separado é matéria-prima.',[0],'Crie três caixas de retalho, por tipo de tecido, e prenda uma amostra em cada uma.'],c:[
['Separe por tipo','Jeans com jeans, malha com malha, tecido plano com tecido plano. Se der, separe também por <b>cor</b> e <b>tamanho</b>.','Uma tira presa do lado de fora mostra o que há dentro.'],
['Seco, limpo e identificado','Umidade vira mofo e perde o lote. Caixa fechada, longe do chão e com etiqueta: tipo, peso aproximado e data.','“Jeans escuro, 6 kg, 12/03.”'],
['Registre as quantidades','Saber quantos quilos foram reaproveitados mostra o impacto real e evita frases sem prova na comunicação.','“Em março, 48 kg voltaram para o ateliê.” Esse número dá para contar.'],
['O que não dá para usar','Óleo, mofo forte e contaminação vão para o destino correto, conforme a orientação da unidade. Não misture com o que está bom.','Um retalho com óleo mancha a caixa inteira.']],
a:[{k:'c',q:'Ajuda o reaproveitamento ou estraga?',g:['Ajuda','Estraga'],i:[['Separar jeans de malha',0],['Guardar úmido, para secar depois',1],['Prender uma amostra do lado de fora',0],['Usar o saco de retalho para o lixo do café',1],['Anotar o peso e a data',0]],e:'O próximo a abrir a caixa vai agradecer.'}],f:'Lei 12.305/2010; '+ROT},
{t:'Embalagem que vai e volta',m:'Caixa viajante',h:['A caixa que fez onze viagens',['Era uma caixa comum, de papelão grosso. Alguém escreveu na lateral: “Viagem 1”. Na loja, em vez de rasgar, desmontaram e mandaram de volta. “Viagem 2.”','Virou brincadeira. Cada setor queria aumentar o número. Na viagem 7, ela ganhou um remendo de fita. Na 11, foi aposentada com direito a foto.','Naquele mês, a compra de caixas caiu. Ninguém tinha feito uma campanha. Tinha sido só uma caneta.'],'Como reduzir, reutilizar e fazer a embalagem voltar. Agora é com você.','A sua proposta foi testada em uma rota, por duas semanas, com número antes e depois. Virou rotina. E a caneta continua lá.','Melhor do que reciclar é não precisar.',[0,1],'Escreva “Viagem 1” em uma caixa boa e acompanhe até onde ela chega.'],c:[
['A ordem certa','Primeiro <b>evitar</b>, depois <b>reutilizar</b> e só então <b>reciclar</b>. É a ordem da lei e do bom senso.','Caixa do tamanho certo evita enchimento.'],
['Fazer voltar','Combine com as lojas: desmontar, amarrar e devolver no mesmo carro que leva a mercadoria. O carro já volta vazio.','Um ponto fixo de retorno em cada loja faz toda a diferença.'],
['Quando aposentar','Rasgada, úmida ou mole não protege mais. Retire fita e etiqueta e mande para a reciclagem, seca e desmontada.','Caixa que não protege custa uma peça.'],
['Teste e meça','Escolha uma rota, um período e uma medida: caixas compradas, voltas por caixa, avarias. Compare e mostre à equipe.','Antes: 60 caixas por mês. Depois: 35.']],
a:[{k:'d',q:'<b>Parte 1.</b> As lojas jogam as caixas fora por falta de espaço. O que você propõe?',o:[['Mandar um aviso proibindo o descarte.',0,'As caixas se acumularam no corredor. Virou outro problema.'],['Combinar que elas voltem desmontadas no mesmo carro da entrega, testando em uma loja.',1,'O carro voltava vazio. Agora, volta com valor.'],['Comprar caixas melhores.',0,'Elas foram para o lixo do mesmo jeito. Só que mais caras.']]},{k:'o',q:'<b>Parte 2.</b> Ordene da melhor para a última opção.',i:['Evitar a embalagem desnecessária','Reutilizar a caixa que já existe','Reciclar a caixa que não serve mais','Descartar o que não tem aproveitamento'],e:'Quanto mais cedo você age, menos resíduo existe.'}],f:'Lei 12.305/2010, art. 9º'}],
[['Logística reversa é:',['Dirigir de ré','O caminho de volta de peças e materiais','A devolução do salário','O estoque ao contrário'],1,0],['Uma peça devolvida deve:',['Esperar o fim do ano','Ir para o lixo','Ter destino e registro em prazo curto','Ficar na caixa D'],2,0],['O retalho deve ser guardado:',['Seco, separado e identificado','Úmido','Misturado','Com o lixo'],0,1],['A melhor opção para a embalagem é:',['Descartar','Reciclar','Comprar nova','Evitar ou reutilizar'],3,2],['Anotar o motivo da devolução serve para:',['Culpar alguém','Descobrir o que melhorar','Preencher papel','Nada'],1,0]],
['De onde veio, por que voltou, como está, para onde vai.','Destino em até 48 horas.','Retalho seco, separado e com amostra.','Evitar, reutilizar, reciclar.','O carro que volta vazio pode voltar com caixas.']);
LG('lg-comunica','tecidos','Comunicação entre CD, ateliê e lojas','FaNetworkWired','#f1b241','Uma informação só, na hora certa, para que ninguém trabalhe no escuro.',[
{t:'Três lugares, uma empresa',m:'Ponte firme',h:['“O pessoal do galpão não ajuda”',['Na loja, diziam: “O galpão não responde”. No galpão, diziam: “A loja pede tudo em cima da hora”. No ateliê: “Ninguém avisa nada para a gente”.','Um dia, Rita, da loja, passou uma manhã no galpão. Viu 60 pedidos na tela, três pessoas e um telefone que não parava.','Na volta, ela disse uma frase curta: “Gente, eles não estão ignorando a gente. Eles estão soterrados”.'],'Por que os setores se desencontram e como pensar no próximo elo da corrente.','Rita passou a mandar um pedido por dia, com tudo junto. O galpão passou a responder no mesmo dia. Nenhum dos dois lados tinha mudado de equipe. Só de olhar.','O outro setor não é adversário. É o próximo da fila.',[0],'Pergunte a alguém de outro setor: o que eu faço que facilita ou atrapalha o seu trabalho?'],c:[
['Cliente interno','Quem recebe o seu trabalho é o seu cliente: a loja para o galpão, o galpão para a loja, o ateliê para os dois. Pergunte do que ele precisa para acertar.','“O que faltou no último pedido para você conseguir atender?”'],
['O que cada um não vê','A loja vê o cliente esperando. O galpão vê a fila de pedidos. O ateliê vê a peça na máquina. Cada um tem <b>um pedaço</b> da verdade.','Antes de reclamar, pergunte: “como está aí?”.'],
['Troca de lugar','Visitar o outro setor por algumas horas ensina mais do que dez reuniões. Se não der para ir, faça uma ligação curta com vídeo.','Um rosto conhecido responde mais rápido do que um número.']],
a:[{k:'c',q:'Essa frase constrói ou destrói a ponte?',g:['Constrói','Destrói'],i:[['“O que você precisa para atender hoje?”',0],['“Esse galpão é uma bagunça”',1],['“Como está a fila aí?”',0],['“Não é problema meu”',1],['“Consigo mandar até as 15h, ajuda?”',0]],e:'A empresa é uma só. O cliente nunca sabe em que setor o erro começou.'}],f:ROT},
{t:'A mensagem completa',m:'Recado certeiro',h:['“Manda aquelas peças?”',['A mensagem chegou às 10h: “Oi! Manda aquelas peças?”. Ivo leu três vezes. Quais peças? Quantas? Para quando? Para onde?','Ele perguntou. A resposta veio às 11h40. Ele perguntou outra coisa. A resposta veio às 14h. O carro tinha saído às 13h.','Foram quatro mensagens, quatro horas e nenhuma peça. A mensagem mais curta do dia foi a que mais demorou.'],'Como pedir e informar de um jeito que se resolve na primeira mensagem.','Criaram um modelo com cinco linhas. O primeiro pedido no novo formato foi atendido em oito minutos. Ivo respondeu com um só símbolo: um polegar para cima.','A mensagem completa é a mais rápida.',[0],'Crie com o outro setor um modelo de pedido em cinco linhas e use por uma semana.'],c:[
['Cinco informações','<b>O quê</b> (código, cor, tamanho), <b>quanto</b>, <b>para onde</b>, <b>para quando</b> e <b>por quê</b>, se for urgente.','“Saia 2210, preta, M, 3 unidades, loja 2, até quinta. Cliente reservou.”'],
['Um canal por assunto','Pedido no lugar de pedido. Urgência por telefone. Conversa no grupo. Quando tudo está em todo lugar, nada é encontrado.','Pedido por áudio se perde. Escreva.'],
['Urgente de verdade','Se tudo é urgente, nada é. Combine o que conta como urgência e use a palavra só nesses casos.','“Cliente na loja esperando” é urgente. “Esqueci de pedir ontem” é outra coisa.'],
['Confirme e feche','Recebeu? <b>Confirme e dê o prazo.</b> Terminou? <b>Avise.</b> Não vai dar? Diga logo. O silêncio obriga o outro a adivinhar.','“Recebido. Sai no carro das 13h.”']],
a:[{k:'c',q:'Dá para atender só com essa mensagem?',g:['Dá','Falta informação'],i:[['“Saia 2210, preta, M, 3 un., loja 2, até quinta”',0],['“Preciso de umas blusas”',1],['“Bolsa 104, 1 un., loja 1, hoje no carro das 13h”',0],['“Manda igual da outra vez”',1],['“Urgente!!!”',1]],e:'Se o outro precisar perguntar, faltou alguma coisa.'}],f:ROT},
{t:'Quando o recado falha',m:'Elo de confiança',h:['A coleção que chegou um dia depois',['A vitrine nova estreava na sexta. As peças chegaram no sábado. A loja jurava que tinha avisado. O galpão jurava que não. O ateliê soube pela internet.','A gerente quer uma reunião. Já há prints circulando, com setas vermelhas.','Você foi chamado para conduzir a conversa. Dá para descobrir quem errou. Ou dá para descobrir como isso nunca mais acontece. Raramente dá para fazer as duas coisas na mesma reunião.'],'Como transformar um desencontro em um combinado que funciona. Você conduz.','Descobriram que a data tinha mudado em uma conversa de corredor. Nasceu o quadro de datas, com um dono só. A coleção seguinte estreou na sexta. Às nove em ponto.','Achar o culpado fecha o caso. Achar a falha fecha o buraco.',[0,1],'Proponha uma conversa de dez minutos por semana entre CD, ateliê e loja.'],c:[
['Fatos em linha do tempo','Comece pelo que aconteceu, na ordem, sem adjetivos: quem soube, quando e por onde.','“Segunda: data combinada. Quarta: mudou, por conversa. Quinta: galpão sem aviso.”'],
['A pergunta certa','Troque “quem errou?” por “<b>em que ponto a informação parou?</b>”. A primeira gera defesa. A segunda gera solução.','A informação parou no corredor. É lá que se conserta.'],
['Um lugar só para a verdade','Datas, prioridades e mudanças ficam em <b>um único lugar</b>, com um responsável. Se não está lá, não vale.','Quadro, planilha ou sistema: tanto faz, desde que seja um só.'],
['Reunião curta e fixa','Dez minutos por semana: o que chega, o que sai, o que preocupa. Evita dez horas de mensagens.','Sempre no mesmo dia, em pé e com hora para acabar.']],
a:[{k:'d',q:'<b>Parte 1.</b> A reunião começa com um print na tela: “Olha aqui quem não avisou!”.',o:[['Peço mais prints, para esclarecer.',0,'Em quinze minutos, havia três versões e nenhum acordo.'],['“Antes disso, vamos montar juntos a linha do tempo e ver em que ponto a informação parou.”',1,'O tom mudou. Apareceu a conversa de corredor.'],['Encerro a reunião.',0,'O problema ficou. E a próxima coleção também atrasou.']]},{k:'o',q:'<b>Parte 2.</b> Coloque a conversa na ordem.',i:['Montar a linha do tempo só com fatos','Descobrir onde a informação parou','Criar um lugar único para datas e mudanças','Definir o responsável e quando será revisto'],e:'Fato, falha, solução e dono.'}],f:ROT}],
[['Cliente interno é:',['Quem compra na loja','Quem recebe o seu trabalho dentro da empresa','O fornecedor','O gerente'],1,0],['Um pedido completo tem:',['Só o nome da peça','Um “urgente”','O quê, quanto, onde, quando e por quê','Um áudio longo'],2,1],['Ao receber um pedido, você deve:',['Confirmar e dar o prazo','Esperar cobrarem','Responder só se der','Encaminhar'],0,1],['A melhor pergunta depois de um erro é:',['Quem errou?','Quem viu?','Quem paga?','Em que ponto a informação parou?'],3,2],['Datas e mudanças devem ficar:',['Na memória','Em um lugar único, com responsável','No corredor','Em vários grupos'],1,2]],
['O outro setor é o próximo da fila.','O quê, quanto, onde, quando, por quê.','Confirme, dê o prazo, avise o fim.','Um lugar só para a verdade.','Onde a informação parou?']);
LG('lg-indicadores','preto','Indicadores da logística','FaChartBar','#713127','Prazo, erros e produtividade: números que ajudam a trabalhar melhor.',[
{t:'O que vale a pena medir',m:'Painel útil',h:['“A gente está indo bem”',['Na reunião, perguntaram como estava a expedição. “Está indo bem”, disse Célio. “Melhor do que no mês passado?”, perguntaram. Ele pensou. “Acho que sim.”','A loja achava que não. Ninguém tinha como saber. Eram duas opiniões, com a mesma força e nenhuma prova.','Sem número, ganha a discussão quem fala mais alto. Com número, ganha o trabalho.'],'Quais são os principais indicadores da logística e o que cada um conta.','Célio começou a anotar uma coisa só: pedidos que saíam no prazo. No mês seguinte, respondeu: “De cada cem, noventa e um. Eram oitenta e quatro”. A sala ficou em silêncio. Do tipo bom.','“Acho” convence pouco. “Noventa e um em cem” convence.',[0],'Escolha um único número para acompanhar por um mês. Um só.'],c:[
['Prazo','<b>Pedidos entregues no prazo ÷ total de pedidos × 100.</b> Mostra se a promessa foi cumprida.','91 no prazo, em 100: 91%.'],
['Qualidade','<b>Pedidos com erro ÷ total × 100.</b> Peça trocada, quantidade errada, avaria. Quanto menor, melhor.','3 erros em 150 pedidos: 2%.'],
['Produtividade','<b>Pedidos ou peças ÷ horas trabalhadas.</b> Olhe sempre junto com a qualidade: rapidez com erro é retrabalho.','120 peças em 6 horas: 20 por hora.'],
['Estoque','<b>Acuracidade</b> (o sistema bate com a prateleira?) e <b>tempo parado</b> (há quanto tempo a peça espera?).','Peça parada há seis meses pede uma decisão.']],
a:[{k:'x',q:'Foram <b>200 pedidos</b> no mês, e <b>184</b> saíram no prazo. Qual é o percentual no prazo? Digite só o número.',t:[['Total de pedidos','No prazo','% no prazo'],['200','184','?']],r:['92','92%'],alvo:[1,2],v:'92%',dica:'184 dividido por 200, vezes 100.',e:'92% no prazo. Agora, olhe os 16 que atrasaram: o que eles têm em comum?'}],f:ROT},
{t:'Ler antes de julgar',m:'Leitura justa',h:['O turno mais lento era o melhor',['O painel mostrava: turno da manhã, 28 peças por hora. Turno da tarde, 19. Alguém comentou, alto: “A tarde está de moleza”.','Lena, do turno da tarde, não respondeu. Só pediu para acrescentarem uma coluna: erros. Manhã, 11. Tarde, 1.','E mais uma: tipo de pedido. A manhã separava caixas fechadas. A tarde, peça por peça. A sala ficou quieta. O número estava certo. A leitura é que estava errada.'],'Como comparar com justiça e não transformar indicador em arma.','O elogio que a tarde recebeu naquele dia foi o primeiro em meses. A manhã pediu para aprender como conferiam. O painel ganhou duas colunas, e o clima, muito mais.','Número sem contexto é fofoca com gráfico.',[0],'Pegue um indicador do seu setor e pergunte: o que ele não está mostrando?'],c:[
['Compare iguais','Mesmo tipo de pedido, mesmo período, mesmas condições. Dezembro com dezembro. Peça solta com peça solta.','Comparar segunda com sábado engana.'],
['Sempre em dupla','Um indicador de <b>rapidez</b> precisa de um de <b>qualidade</b> ao lado. Um sozinho empurra as pessoas para o lado errado.','Meta só de velocidade? Prepare-se para as trocas.'],
['Olhe a tendência','Um dia ruim não é um problema. <b>Três semanas caindo</b>, sim. Um gráfico de linha mostra isso num instante.','Ponto isolado: observe. Direção: aja.'],
['Número não humilha','Ranking que expõe pessoas gera medo, erro escondido e pode ser <b>assédio</b>. Mostre o resultado da equipe. O individual se conversa em particular.','“Onde o processo trava?” rende mais do que “quem é o mais lento?”.']],
a:[{k:'c',q:'É uma leitura justa ou apressada?',g:['Justa','Apressada'],i:[['Comparar dezembro com dezembro',0],['“Um dia ruim, equipe ruim”',1],['Ver a velocidade junto com os erros',0],['Expor no mural o nome de quem foi mais lento',1],['Observar três semanas de queda',0]],e:'O número começa a conversa. Não termina.'}],f:'Lei 14.457/2022; '+ROT},
{t:'Do número à melhoria',m:'Mão na causa',h:['Dezesseis atrasos',['Você tem na mão a lista dos 16 pedidos que atrasaram. Dá para dizer “precisamos nos esforçar mais”. Todo mundo concorda, e nada muda.','Ou dá para fazer uma coisa menos emocionante: marcar, um por um, o motivo. Três por falta de peça. Dois por endereço errado. Onze porque chegaram depois das 16h.','Onze. A resposta estava ali, esperando alguém contar.'],'Como sair do indicador e chegar a uma ação que funciona. A melhoria é sua.','O horário de corte foi combinado com as lojas. No mês seguinte, foram quatro atrasos. Ninguém trabalhou mais. Trabalharam antes.','O esforço cansa. A causa resolve.',[0,1],'Classifique os últimos dez erros do seu setor por motivo. Qual aparece mais?'],c:[
['Poucas causas, muitos problemas','É comum que <b>poucos motivos</b> respondam pela maior parte dos erros. É a ideia do <b>Pareto</b>. Ache o maior e comece por ele.','11 de 16 atrasos com a mesma causa: já sei por onde começar.'],
['Uma mudança por vez','Teste <b>uma</b> ação, com responsável e prazo. Se mudar tudo junto, você nunca saberá o que funcionou.','“Pedidos até as 16h saem no dia. Teste por quatro semanas.”'],
['Compare antes e depois','Use o mesmo indicador, no mesmo tipo de período. Se melhorou, vire padrão. Se não, ajuste e tente de novo.','Antes: 16 atrasos. Depois: 4.'],
['Conte para quem fez','Mostre o resultado à equipe e agradeça a quem ajudou. Número que volta para as pessoas vira motivação.','“Caiu de 16 para 4. Foi a ideia da Lena.”']],
a:[{k:'x',q:'<b>Parte 1.</b> Qual motivo você ataca primeiro? Digite a <b>célula</b> do motivo que mais aparece.',t:[['Motivo','Atrasos'],['Falta de peça','3'],['Endereço errado','2'],['Pedido depois das 16h','11']],r:['A4','B4'],dica:'Ache o maior número na coluna B e veja a linha dele.',e:'Linha 4: pedido depois das 16h, com 11 dos 16 atrasos.'},{k:'d',q:'<b>Parte 2.</b> Qual ação você testa?',o:[['Peço que todos se esforcem mais.',0,'Todos se esforçaram. Os pedidos continuaram chegando às 16h30.'],['Combino com as lojas um horário de corte e comparo depois de quatro semanas.',1,'De 16 atrasos para 4. E a equipe passou a sair no horário.'],['Mudo o horário, o layout e a escala na mesma semana.',0,'Melhorou um pouco. Ninguém sabe por quê.']]}],f:'Princípio de Pareto; ciclo PDCA; '+ROT}],
[['91 pedidos no prazo, em 100, é:',['Erro de 91%','91% no prazo','Produtividade','Acuracidade'],1,0],['Rapidez deve ser vista junto com:',['A cor da caixa','O clima','A qualidade','O preço'],2,1],['Um dia ruim isolado:',['Pede observação','É uma crise','Pede punição','Encerra o mês'],0,1],['Para melhorar, comece:',['Por todas as causas','Pela mais fácil','Pelo mais lento','Pela causa que mais aparece'],3,2],['Expor o nome do mais lento:',['Motiva','Pode ser assédio e esconde erros','É obrigatório','É justo'],1,1]],
['No prazo ÷ total × 100.','Velocidade sempre ao lado da qualidade.','Compare iguais.','Ache a causa que mais se repete.','Uma mudança por vez.']);
LG('lg-excel','tecidos','Excel para controle de estoque','FaFileExcel','#b99678','Entradas, saídas, saldo e alerta de estoque mínimo, com vídeo e prática.',[
{t:'A planilha de movimento',m:'Lista viva',h:['O papel que ficou no bolso',['As saídas eram anotadas em papel e passadas para a planilha no fim do dia. Naquele dia, o papel ficou no bolso da calça. A calça foi para a máquina.','Vinte e duas saídas viraram uma bolinha branca. No dia seguinte, a planilha dizia que havia peças. A prateleira dizia que não.','Não era falta de cuidado. Era um passo a mais entre o fato e o registro. Quanto maior a distância, mais coisas se perdem no caminho.'],'Como montar uma lista de entradas e saídas simples, que todos conseguem usar.','Colocaram a planilha em um computador ao lado da porta. Saiu, anotou. A calça pode ir para a máquina em paz.','Registre onde acontece, quando acontece.',[0],'Monte uma lista com data, código, tipo e quantidade e registre tudo por um dia.'],c:[
['As colunas certas','<b>Data | Código | Produto | Tipo (Entrada ou Saída) | Quantidade | Responsável.</b> Uma linha por movimento. Sem linha em branco no meio.','05/03 | 2210 | Saia preta M | Saída | 3 | Neide'],
['Escreva sempre igual','“Saída”, “saida” e “SAIDA ” com espaço confundem as contas. Use uma <b>lista suspensa</b>: em <b>Dados, Validação de Dados</b>, escolha “Lista” e digite Entrada;Saída.','Clicar é mais rápido do que digitar. E não erra.'],
['Proteja o que é fórmula','Deixe uma aba para <b>digitar</b> e outra para <b>resumir</b>. Congele a linha de título em <b>Exibir, Congelar Painéis</b>. Faça uma cópia por semana.','Quem digita não precisa mexer nas contas.']],
a:[{k:'c',q:'Este registro está pronto para a planilha?',g:['Pronto','Precisa de ajuste'],i:[['05/03 | 2210 | Saída | 3',0],['ontem | saia | saiu umas 3',1],['06/03 | 2210 | Entrada | 10',0],['2210 e 2211 | Saída | 3 e 5, na mesma linha',1]],e:'Uma linha, um movimento, sempre no mesmo formato.'}],f:'Suporte da Microsoft, validação de dados e congelar painéis'},
{t:'O saldo que se calcula',m:'Conta automática',h:['“Quantas temos?”',['A pergunta chegava dez vezes por dia. E, dez vezes por dia, alguém somava na calculadora: entrou isso, saiu aquilo.','Uma tarde, o estagiário escreveu uma linha estranha, cheia de parênteses. Apertou Enter. O saldo apareceu. Mudou uma saída, e o saldo mudou junto.','“Como você fez isso?” Ele ficou vermelho: “É só pedir para ele somar as entradas e tirar as saídas”.'],'Como calcular o saldo com fórmulas que se atualizam sozinhas.','Agora, quando alguém pergunta “quantas temos?”, a resposta é: “Olha lá”. O estagiário foi contratado.','Saldo é entrada menos saída. O Excel cuida do resto.',[0,1],'Escreva a fórmula de saldo para três produtos do seu setor.'],c:[
['A conta básica','<b>Saldo = estoque inicial + entradas - saídas.</b> Se cada um está em uma célula: <b>=B2+C2-D2</b>.','10 iniciais, mais 20, menos 12: saldo 18.'],
['SOMASES: soma com condições','Para somar da lista só as entradas de um código: <b>=SOMASES(E:E;B:B;"2210";D:D;"Entrada")</b>. Primeiro o que somar, depois cada condição.','Troque “Entrada” por “Saída” para ter o total de saídas.'],
['Entradas menos saídas','Uma fórmula só dá o saldo: a <b>SOMASES das entradas</b> menos a <b>SOMASES das saídas</b>. Use o endereço da célula no lugar do código, para poder arrastar.','<b>=SOMASES(E:E;B:B;A2;D:D;"Entrada")-SOMASES(E:E;B:B;A2;D:D;"Saída")</b>'],
['Saldo negativo é alerta','Não existe estoque de -3. Saldo negativo mostra entrada não registrada ou saída lançada duas vezes. Investigue.','Achou um negativo? Volte à lista e filtre o código.']],
a:[{k:'x',q:'Escreva a fórmula do <b>saldo</b> da saia, na célula E2.',t:[['Produto','Inicial','Entradas','Saídas','Saldo'],['Saia 2210','10','20','12','?'],['Bolsa 104','5','8','6','7']],r:['=B2+C2-D2','=C2+B2-D2','=B2-D2+C2','=C2-D2+B2','=SOMA(B2:C2)-D2'],alvo:[1,4],v:'18',dica:'Comece com =. Some o inicial (B2) com as entradas (C2) e tire as saídas (D2).',e:'10 + 20 - 12 = 18. Arraste para baixo, e todos os produtos ficam prontos.'},{k:'x',q:'Um produto tem estoque inicial <b>15</b>, entradas <b>30</b> e saídas <b>38</b>. Qual é o saldo?',t:[['Inicial','Entradas','Saídas','Saldo'],['15','30','38','?']],r:['7','=A2+B2-C2'],alvo:[1,3],v:'7',dica:'15 mais 30, menos 38.',e:'Saldo 7. E, se o mínimo for 10, já está na hora de pedir.'}],f:'Suporte da Microsoft, função SOMASES'},
{t:'O alerta que avisa antes',m:'Estoque inteligente',h:['Acabou. De novo',['“Acabou a sacola.” A frase chegava sempre no sábado, com a loja cheia. Alguém corria até a papelaria e pagava o triplo.','Você olha a planilha. O número estava lá, na quinta-feira: 40. Ninguém reparou, porque 40 é só um número, em preto, no meio de outros números em preto.','E se ele ficasse vermelho? E se, em vez de esperar alguém reparar, a planilha avisasse?'],'Como criar um alerta de estoque mínimo e um resumo para a reunião.','Na quinta seguinte, uma célula ficou vermelha. As sacolas chegaram na sexta. No sábado, ninguém falou delas. Foi o melhor elogio possível.','Bom controle é o que avisa antes.',[0,1],'Defina o estoque mínimo de cinco itens e crie o alerta na sua planilha.'],c:[
['Estoque mínimo','É a quantidade que dá tempo de repor sem faltar. Uma conta simples: <b>consumo por dia × dias que a reposição leva</b>, mais uma folga.','Usa 20 sacolas por dia, demora 3 dias: 60, mais 20 de folga = 80.'],
['O alerta com SE','<b>=SE(E2<=F2;"REPOR";"OK")</b>: se o saldo (E2) for menor ou igual ao mínimo (F2), mostra REPOR.','Filtre a coluna por “REPOR”, e a lista de compras está pronta.'],
['Cor que chama','Em <b>Página Inicial, Formatação Condicional</b>, escolha “É igual a” e digite REPOR. A célula se pinta sozinha.','Vermelho para repor. O resto, sem cor. Cor demais não avisa nada.'],
['Resumo em um clique','Com a <b>Tabela Dinâmica</b>, veja as saídas por produto ou por loja. Produto em <b>Linhas</b>, quantidade em <b>Valores</b>, tipo em <b>Filtros</b>.','“Quais foram os cinco itens que mais saíram em março?” Resposta em dez segundos.']],
a:[{k:'x',q:'Escreva a fórmula do <b>alerta</b> em D2: se o saldo (B2) for menor ou igual ao mínimo (C2), mostre <b>REPOR</b>. Se não, <b>OK</b>.',t:[['Item','Saldo','Mínimo','Alerta'],['Sacola','40','80','?'],['Etiqueta','500','200','OK']],r:['=SE(B2<=C2;"REPOR";"OK")','=SE(C2>=B2;"REPOR";"OK")','=SE(B2>C2;"OK";"REPOR")','=SE(C2<B2;"OK";"REPOR")'],alvo:[1,3],v:'REPOR',dica:'Modelo: =SE(condição;"REPOR";"OK"). A condição é B2<=C2.',e:'40 é menor que 80: REPOR. Em uma quinta-feira, e não no sábado.'},{k:'x',q:'A loja usa <b>15 caixas por dia</b>, e a entrega demora <b>4 dias</b>. Qual é o estoque mínimo, sem contar a folga?',t:[['Consumo por dia','Dias para repor','Mínimo'],['15','4','?']],r:['60','=A2*B2','=B2*A2'],alvo:[1,2],v:'60',dica:'Consumo por dia vezes os dias que a reposição leva.',e:'60 caixas. Some uma folga para imprevistos, e o sábado será tranquilo.'}],f:'Suporte da Microsoft, função SE e formatação condicional'}],
[['Cada linha da lista deve ter:',['O dia inteiro','Um movimento','Só o total','Uma cor'],1,0],['Saldo é:',['Entradas + saídas','Saídas - entradas','Inicial + entradas - saídas','Só o inicial'],2,1],['Saldo negativo indica:',['Erro de registro','Lucro','Estoque cheio','Promoção'],0,1],['O alerta de reposição usa a função:',['MÉDIA','MÁXIMO','PROCV','SE'],3,2],['Usa 10 por dia, e demora 3 dias para repor. O mínimo é, pelo menos:',['3','30','13','10'],1,2]],
['Registre na hora e no lugar.','Uma linha, um movimento.','=B2+C2-D2 dá o saldo.','=SE(saldo<=mínimo;"REPOR";"OK").','Mínimo = consumo por dia × dias para repor.']);

/* contexto de cada fase: título, história, o que vai entender, desfecho, frase para levar, práticas usadas */
for(const [k,v] of Object.entries({
"assedio": [
[
"Era só uma brincadeira. Para quem?",
[
"Todos os dias, às oito, o ateliê ria. Alguém soltava o mesmo apelido sobre o corpo de Fábio, e a sala inteira acompanhava. Fábio ria também. Era mais fácil rir do que explicar.",
"Um mês depois, ele parou de almoçar com o grupo. Depois, parou de dar ideias. No fim, começou a faltar. Ninguém entendeu o motivo. Afinal, “ele sempre levou na esportiva”.",
"O assédio quase nunca chega gritando. Muitas vezes, ele chega rindo, vira costume e se esconde na frase “aqui sempre foi assim”."
],
"Como separar uma convivência saudável de uma conduta que machuca, antes que ela vire rotina.",
"Um colega percebeu e disse, sem discurso: “Vamos chamar o Fábio pelo nome?”. O apelido sumiu em uma semana. Fábio voltou a almoçar com o grupo, e as ideias dele voltaram junto.",
"Se só um lado ri, não é brincadeira.",
[
0
]
],
[
"O que você faz nos próximos dez segundos?",
[
"Fim de tarde, loja cheia. Lia atende um cliente que troca o assunto da roupa pelo corpo dela. Ela perde a voz. Olha em volta, procurando alguém.",
"A três passos dali, dois colegas viram tudo. Um pensa: “não é comigo”. O outro pensa: “não sei o que fazer”. Os dois ficam parados, e Lia se sente sozinha em uma loja lotada.",
"A maioria das pessoas não se omite por maldade. Omite-se porque ninguém ensinou o que fazer. É isso que muda agora."
],
"O que fazer quando acontece com você, quando alguém te conta e quando você presencia.",
"Bastou uma frase: “Lia, me ajuda aqui um minuto?”. Ela saiu da situação, a liderança assumiu o atendimento, e alguém perguntou como ela estava. Dez segundos de coragem tranquila mudaram o dia dela.",
"Você não precisa enfrentar ninguém para proteger alguém.",
[
0
]
],
[
"Ele quis ajudar. E quase estragou tudo",
[
"Quando soube do que acontecia com uma colega, Otto fez o que parecia certo: chamou o acusado para “tirar satisfação” na frente de todos.",
"Em uma hora, o ateliê inteiro sabia. A colega, que tinha pedido discrição, virou assunto. E o acusado teve tempo de combinar versões.",
"Boa intenção sem caminho certo pode ferir de novo. Por isso existem canais: eles protegem quem fala, ouvem os dois lados e deixam a apuração com quem foi preparado para ela."
],
"Quais são os canais, o que a lei garante e qual é a parte de cada um.",
"Otto pediu desculpas e, dessa vez, fez diferente: explicou a Ouvidoria e o RH e se ofereceu para ir junto. O relato foi registrado e apurado com sigilo, com cada parte ouvida em separado.",
"Acolher é seu papel. Apurar é papel do canal.",
[
0
]
],
[
"O grupo de mensagens também é local de trabalho",
[
"São 21h. O celular vibra: uma montagem com a foto de Davi, seguida de uma fila de risadas. Você está no sofá, fora do expediente, e poderia só virar a tela para baixo.",
"Só que Davi também recebeu. E amanhã, às oito, ele vai entrar na mesma sala que todos os que riram.",
"Nem toda situação vem com etiqueta. Entre o elogio e o constrangimento, entre a piada e a humilhação, existe uma zona cinzenta. É nela que o seu critério faz diferença."
],
"Como decidir nas situações que não parecem óbvias. Desta vez, você escreve o rumo da história de Davi.",
"Davi foi ouvido, e o caso seguiu pelo canal certo. Ele contou depois que o que mais pesou não foi a montagem. Foi achar que todos concordavam com ela. Uma única mensagem quebrou essa ideia.",
"Silêncio também é resposta. Escolha a sua.",
[
1,
2
]
]
],
"psico": [
[
"A equipe não ficou fraca. O trabalho ficou pesado",
[
"Célia lidera a expedição há seis anos. Neste mês, dois colaboradores choraram no banheiro, um pediu para sair e o erro nas caixas dobrou. O primeiro pensamento dela foi: “essa geração não aguenta nada”.",
"Depois ela olhou para o quadro na parede. Os pedidos tinham crescido, a equipe tinha diminuído e a prioridade mudava três vezes por dia, cada vez na voz de um chefe diferente.",
"A pergunta mudou. Em vez de “o que há de errado com eles?”, ela perguntou: “o que há de errado com este trabalho?”. É nessa troca que começa a prevenção."
],
"O que são os riscos psicossociais e por que eles estão no trabalho, e não na personalidade das pessoas.",
"Célia combinou uma só voz para definir prioridades. Em poucos dias, o quadro deixou de mudar a cada hora. Ninguém precisou “ficar mais forte”. O trabalho é que ficou mais claro.",
"Antes de perguntar o que a pessoa tem, pergunte o que o trabalho tem.",
[
0
]
],
[
"Os sinais estavam lá. Todos eles",
[
"Bruno era o primeiro a chegar. Depois passou a chegar em cima da hora. Depois, atrasado. Parou de almoçar com o grupo e trocou duas etiquetas na mesma manhã.",
"Cada sinal, sozinho, tinha uma desculpa: o ônibus, o calor, o cansaço. Juntos, contavam uma história que ninguém parou para ler.",
"Líder atento não é quem adivinha. É quem percebe a mudança, chega perto com respeito e pergunta antes de concluir."
],
"Quais sinais pedem atenção e como transformar uma percepção em conversa.",
"Na conversa, Bruno contou que acumulava duas funções havia um mês. Não era desinteresse. Era excesso. A carga foi redistribuída, e ele voltou a almoçar com o grupo.",
"Um sinal é detalhe. Três sinais são um pedido.",
[
0
]
],
[
"A palestra foi linda. Na segunda, tudo igual",
[
"Teve café da manhã, balão e uma palestra sobre bem-estar. Todos aplaudiram. Na segunda-feira, a mesma pilha de pedidos esperava a mesma equipe reduzida, com o mesmo prazo.",
"“De que adianta aprender a respirar, se não dá tempo nem de parar?”, disse alguém, baixinho.",
"A frase é dura e certeira. Cuidar da pessoa é importante. Só que, quando a causa está na organização do trabalho, é ela que precisa mudar primeiro."
],
"Em que ordem agir, como registrar e quando buscar ajuda especializada.",
"O líder escolheu uma única mudança: horário limite para pedido urgente. Deu nome ao responsável, marcou a data e voltou para conferir. Foi menos bonito do que o balão e funcionou muito mais.",
"Primeiro mude o trabalho. Depois, ofereça o apoio.",
[
0
]
],
[
"Três pedidos de transferência e uma pergunta",
[
"Na separação de pedidos, três pessoas pediram para mudar de setor em dois meses. Nenhuma reclamou. Todas disseram a mesma frase educada: “quero novos desafios”.",
"Você é o líder da área. Pode aceitar a resposta pronta e contratar outras três. Ou pode desconfiar de que o próximo trio vai dizer a mesma coisa.",
"Daqui em diante, a história é sua."
],
"Como conduzir uma conversa de cuidado e corrigir a causa. As decisões são suas.",
"Com um horário limite para os pedidos e uma escala avisada com antecedência, os pedidos de saída pararam. O setor continuou exigente. Só deixou de ser um lugar de onde as pessoas queriam fugir.",
"As pessoas não fogem do trabalho. Fogem do jeito como ele está organizado.",
[
1,
2
]
]
],
"coleta": [
[
"O dia em que o lixo contou a nossa história",
[
"Na sexta-feira, o saco preto rasgou no meio do galpão. No chão, apareceu tudo misturado: papelão limpo, garrafa, borra de café e um punhado de retalhos ainda bonitos.",
"Alguém comentou: “Olha quanta coisa boa a gente ia jogar fora”. Ficou aquele silêncio de quem trabalha com moda circular e acabou de ver o contrário dela no próprio chão.",
"Quase nada ali era lixo. Virou lixo no momento em que foi misturado. Um copo com resto de café é capaz de estragar um saco inteiro de papel limpo."
],
"O que é resíduo, o que é rejeito e por que a separação começa na sua mão.",
"Naquele dia, a equipe separou o conteúdo do saco sobre uma lona. O que sobrou para o descarte comum coube em uma sacola pequena. Ninguém precisou de cartaz para entender.",
"Nada nasce lixo. A mistura é que transforma.",
[
1
]
],
[
"Três segundos diante da lixeira",
[
"Você está com um pote de iogurte na mão. Azul, vermelha, verde, amarela, marrom, cinza. Tem gente atrás esperando. Você joga na primeira e sai andando.",
"Todos já fizemos isso. Não por descaso, mas por dúvida. E a dúvida, repetida por muitas pessoas, faz a coleta seletiva existir na placa e não funcionar na prática.",
"A boa notícia: são poucas regras. Quando você entende a lógica, os três segundos bastam."
],
"O que cada cor significa, como preparar o material e o que nunca vai na lixeira comum.",
"Quem aprende a esvaziar, enxaguar e deixar secar resolve a maior parte das dúvidas antes de chegar à lixeira. E quem embrulha e identifica o vidro quebrado protege uma mão que nunca vai conhecer.",
"Do outro lado do saco, existe uma pessoa.",
[
1
]
],
[
"O retalho que virou vitrine",
[
"Era um pedaço de jeans do tamanho de uma mão. Estava indo para o descarte quando uma costureira parou e perguntou: “Posso ver?”.",
"Ela juntou com outros dez. Virou detalhe de bolso, depois virou peça, depois virou a primeira coisa que o cliente tocava ao entrar.",
"Na Muda, a coleta seletiva começa uma pergunta antes da lixeira: isto ainda pode ser usado aqui? É essa pergunta que separa uma empresa que recicla de uma empresa circular."
],
"Como cuidar de retalhos, caixas e embalagens na loja, no ateliê e no galpão.",
"Hoje, os retalhos daquele ateliê têm caixa própria, separados por tipo e tamanho e sempre secos. O que antes ocupava espaço agora espera a próxima ideia.",
"Antes de perguntar onde jogar, pergunte se dá para usar.",
[
1
]
],
[
"Quatro da tarde, chuva e papelão na porta",
[
"A coleta passa às cinco. As caixas estão empilhadas na calçada desde o almoço, desmontadas, amarradas, tudo certo. Aí o céu fecha.",
"Papelão molhado perde qualidade e pode deixar de ser reciclado. Em dez minutos, o trabalho da semana inteira pode virar rejeito.",
"Coleta seletiva de verdade acontece assim: no imprevisto, no detalhe, na decisão de quem estava por perto. Hoje, quem está por perto é você."
],
"Como montar um posto de coleta que funciona e resolver os imprevistos do dia a dia.",
"As caixas entraram, a coleta levou tudo seco, e a equipe combinou um lugar coberto para os próximos dias. O imprevisto virou rotina melhor.",
"Rotina boa é aquela que aguenta um dia de chuva.",
[
1
]
]
],
"circular": [
[
"Uma calça, duas histórias",
[
"Imagine duas calças jeans iguais, compradas no mesmo dia. A primeira rasgou no joelho e foi para o lixo. Fim.",
"A segunda também rasgou. Só que alguém olhou para ela e viu tecido bom em volta do rasgo. Virou saia. Anos depois, virou bolsa. Um dia, a barra virou o detalhe de uma jaqueta que uma pessoa escolheu entre dezenas.",
"As duas calças gastaram a mesma água, a mesma energia e o mesmo trabalho para existir. A diferença estava em quem olhou para o rasgo."
],
"O que muda quando saímos do “usar e jogar fora” e o que cada palavra da moda circular quer dizer.",
"Você acabou de aprender a enxergar a segunda calça. É esse olhar que sustenta tudo o que fazemos aqui, da triagem à vitrine.",
"O fim de uma peça é uma decisão, não um destino.",
[
0
]
],
[
"Quantas mãos cabem em uma jaqueta?",
[
"Uma cliente segura uma jaqueta feita de retalhos e diz: “Que linda. Quem fez?”. O vendedor pensa um instante antes de responder.",
"Fez quem recebeu o jeans e percebeu que servia. Fez quem separou por cor. Quem desenhou a combinação. Quem costurou reto onde o tecido queria entortar. Quem revisou o último ponto. Quem pendurou com a frente virada para a porta.",
"Se uma dessas mãos falha, a peça não chega. Se todas acertam, ela dura anos."
],
"Como cada área participa da peça e por que qualidade também é sustentabilidade.",
"“Muita gente boa”, respondeu o vendedor. E contou o caminho da peça. A cliente levou a jaqueta e a história junto.",
"Você não faz uma etapa. Você faz parte da peça.",
[
1
]
],
[
"A frase bonita que podia custar a confiança",
[
"O cartaz estava pronto: “Moda 100% sustentável, salva o planeta”. Bonito, forte e impossível de provar.",
"Um cliente curioso perguntou ao balcão: “Cem por cento como?”. Quem atendia travou. Não havia resposta, porque a frase tinha nascido do entusiasmo, não dos fatos.",
"Temos uma história boa de verdade. Ela não precisa de exagero. Precisa de precisão."
],
"Como contar o valor da peça com honestidade e reconhecer o greenwashing.",
"O cartaz mudou para uma frase simples: “Esta peça foi feita com jeans reaproveitado, costurada à mão no nosso ateliê”. Vale quando for verdade para aquela peça, e aí ninguém trava na hora de explicar.",
"A verdade bem contada vende mais do que a promessa grande.",
[
1
]
],
[
"“Se é de retalho, por que não é mais barato?”",
[
"A pergunta chega em um sábado cheio. O tom não é de ofensa, é de curiosidade. Mas ela mexe com quem sabe o trabalho que a peça deu.",
"Dá para responder com pressa, na defensiva. Ou dá para fazer daquela pergunta o melhor momento do atendimento.",
"Quem pergunta o preço está pedindo para entender o valor. É a deixa perfeita para contar a história certa."
],
"Como apresentar uma peça em 30 segundos e responder às perguntas difíceis com calma e fatos.",
"O cliente ouviu sobre a triagem, a combinação dos tecidos e a costura manual. Passou a mão na peça de novo, mais devagar. O preço era o mesmo. O olhar dele, não.",
"Preço é um número. Valor é uma história bem contada.",
[
1
]
]
],
"cnv": [
[
"Cinco palavras que fecharam uma porta",
[
"“Você nunca entrega no prazo.” Foram cinco palavras. Gerson, que tinha atrasado duas entregas das últimas dez, ouviu apenas uma delas: nunca.",
"Ele parou de escutar ali. Passou os minutos seguintes montando a defesa, lembrando as oito entregas certas. A gerente saiu achando que ele não se importava. Ele saiu achando que ela era injusta.",
"Os dois queriam a mesma coisa: que a entrega chegasse na hora. O que faltou não foi boa vontade. Foi um jeito de dizer."
],
"Os quatro passos da Comunicação Não Violenta e a diferença entre o fato e a opinião.",
"Na segunda tentativa, a gerente disse: “Duas entregas desta semana atrasaram um dia. Fiquei preocupada, porque a loja contava com elas. O que aconteceu?”. Gerson contou. Resolveram em cinco minutos.",
"Descreva o que a câmera filmaria. O resto é opinião.",
[
0
]
],
[
"“Aqui ninguém me escuta!”",
[
"A voz saiu mais alta do que ele queria. O setor inteiro parou. O gerente sentiu o rosto esquentar e já tinha a resposta na ponta da língua: “Abaixe o tom”.",
"Só que, por baixo do grito, havia um pedido feito três vezes, em voz baixa, e esquecido três vezes.",
"Quem escuta só o tom perde o recado. Quem escuta o recado quase sempre muda o tom."
],
"Como pedir de forma clara e ouvir a necessidade que está por trás da queixa.",
"O gerente respirou e disse: “Você pediu algo e eu não respondi. É isso?”. O ombro do colaborador baixou na hora. A conversa que começou em grito terminou em combinado.",
"Toda reclamação é um pedido que cansou de esperar.",
[
1
]
],
[
"A mensagem que você não enviou",
[
"São 18h40. O estoque errou de novo, e o cliente ouviu de você um “sinto muito” que não era seu. Você abre a mensagem e digita tudo o que pensa. Em maiúsculas.",
"O dedo está em cima do botão. Existem dois futuros a partir daqui. Em um deles, você tem cinco minutos de alívio e três semanas de clima ruim.",
"No outro, você apaga, respira e prepara uma conversa. Dá mais trabalho hoje e muito menos amanhã."
],
"Como preparar uma conversa difícil, lidar com a própria raiva e ser firme sem atacar.",
"Você apagou. No dia seguinte, falou do fato, do efeito e do que precisava. Descobriu que o estoque recebia a lista incompleta. O erro tinha uma causa, e agora tinha solução.",
"Raiva é aviso, não é roteiro.",
[
1
]
],
[
"A bancada da discórdia",
[
"Todas as manhãs, Igor encontra a bancada bagunçada. Todas as noites, Renato corre para terminar a última peça antes do fim do turno. Um diz “folgado”. O outro diz “implicante”.",
"Eles já não se cumprimentam. O assunto é uma bancada, mas virou caráter.",
"Você lidera os dois. Escolher um lado é rápido e não resolve. Entender o que cada um precisa demora dez minutos e pode encerrar a briga."
],
"Como traduzir ataques em necessidades e conduzir uma conversa entre duas pessoas.",
"Igor precisava das ferramentas à mão. Renato precisava de tempo para terminar. Reservaram os dez minutos finais do turno, dentro do expediente, para arrumar. A bancada ficou limpa, e o bom-dia voltou.",
"Quando o rótulo sai da conversa, a solução entra.",
[
2
]
]
],
"pdi": [
[
"O plano que dormiu na gaveta",
[
"Todo ano era igual: em janeiro, a equipe preenchia o PDI. Em fevereiro, ninguém lembrava o que tinha escrito. Em dezembro, copiavam o do ano anterior.",
"Até que Noel, gerente de loja, fez uma pergunta diferente a uma pessoa do time: “Daqui a um ano, o que você quer conseguir fazer que hoje não consegue?”.",
"Ela respondeu sem pensar: “Quero abrir a loja sozinha”. Pronto. O papel tinha acabado de ganhar um motivo."
],
"O que é um PDI de verdade, de quem ele é e como escolher o foco certo.",
"O plano dela coube em meia folha. Só tinha um foco. E, por ser dela, não foi para a gaveta: foi para a rotina.",
"PDI não é formulário. É um acordo com o futuro de alguém.",
[
0
]
],
[
"“Melhorar a comunicação” não leva a lugar nenhum",
[
"Estava escrito assim, em letra caprichada: “Meta: melhorar a comunicação”. O gerente leu, concordou com a cabeça e assinou.",
"Três meses depois, os dois se encontraram para avaliar. Melhorou? Ela achava que sim. Ele achava que não. Os dois estavam certos, porque ninguém tinha combinado o que seria melhorar.",
"Meta vaga é gentil no começo e injusta no fim. Meta clara dá trabalho por dez minutos e protege os dois pelo resto do ano."
],
"Como transformar intenção em meta e escolher ações que ensinam de verdade.",
"A meta virou: “Conduzir a reunião de segunda, em até 15 minutos, a partir de março”. Dava para ver, medir e comemorar.",
"Se não dá para ver quando aconteceu, ainda não é meta.",
[
0
]
],
[
"Dois meses depois, silêncio",
[
"Rafael saiu animado da conversa de PDI. Dois meses se passaram. Nenhuma ação começou, e ele desviava o olhar quando cruzava com o gerente.",
"A conclusão fácil estava pronta: falta de interesse. Só que o plano tinha oito ações, todas grandes. Rafael não sabia por onde começar e ficou com vergonha de contar.",
"Planos raramente morrem por preguiça. Morrem por falta de conversa."
],
"Como acompanhar sem vigiar, ajustar sem culpa e manter o plano vivo.",
"Uma conversa de 15 minutos cortou o plano pela metade e definiu um primeiro passo pequeno. Rafael começou na mesma semana.",
"Plano sem encontro marcado é só papel.",
[
1
]
],
[
"Tiago quer liderar. Você precisa dele no estoque",
[
"Tiago é bom, tem vontade e já avisou: quer ser líder. Você olha para a área e vê outra urgência: alguém precisa dominar o estoque, e ele é a melhor pessoa para isso.",
"Parece um impasse. O sonho dele de um lado, a necessidade da loja do outro.",
"E se não forem dois caminhos? Um bom PDI costura os dois: o que a pessoa quer e o que a área precisa, na mesma linha."
],
"Como montar um PDI completo, da primeira conversa à última revisão.",
"Tiago organizou o inventário coordenando duas pessoas. Aprendeu o processo e praticou liderança. A loja ganhou um estoque em ordem e um futuro líder.",
"O melhor plano serve à pessoa e à loja ao mesmo tempo.",
[
2
]
]
],
"vendas": [
[
"Ela quase foi embora",
[
"A cliente parou na porta. Olhou para dentro, viu dois vendedores conversando e deu meio passo para trás. Ninguém fez nada de errado. Só não fizeram nada.",
"Então um deles levantou os olhos, sorriu e disse: “Boa tarde! Fique à vontade, estou por aqui”. E voltou a arrumar a arara, sem persegui-la.",
"Ela entrou. Os primeiros segundos não vendem a roupa. Eles vendem a permissão para a pessoa ficar."
],
"Como receber bem, ler os sinais do cliente e preparar a loja para dizer “seja bem-vindo”.",
"Ela ficou vinte minutos, provou três peças e levou uma. Na saída, comentou: “Gostei daqui”. Repare que ela não falou da roupa.",
"O cliente decide ficar antes de decidir comprar.",
[
0
]
],
[
"“Essa sai muito” não é argumento",
[
"O vendedor conhecia o tecido, a modelagem e o preço de cor. Falou tudo em um minuto. O cliente agradeceu e devolveu o cabide.",
"Na arara ao lado, outra pessoa do time perguntou: “É para alguma ocasião?”. “Um casamento de dia, no sítio, e eu morro de calor.”",
"Em uma frase, ela soube a ocasião, o lugar e a maior preocupação dele. O primeiro vendedor falou da peça. A segunda descobriu para quem era a peça."
],
"Como perguntar antes de oferecer e transformar característica em benefício.",
"“Esta aqui é de algodão leve e solta no corpo: você dança a tarde toda sem sentir calor.” Mesma arara, mesmo preço. Agora, com motivo.",
"Primeiro descubra a história do cliente. Depois conte a da peça.",
[
1
]
],
[
"O cliente irritado é um cliente que voltou",
[
"Ele entra com a sacola na mão e a testa franzida. A costura abriu na segunda vez que usou. A voz é seca: “Quero saber como vocês resolvem isso”.",
"É tentador se defender. Mas repare em um detalhe: ele poderia ter desistido da loja, falado mal para os amigos e nunca mais aparecer. Em vez disso, veio até você.",
"Reclamação é a última chance que o cliente dá. E uma chance bem usada pode valer mais do que uma venda perfeita."
],
"Como acolher dúvidas e reclamações, fechar sem empurrar e cuidar do depois.",
"Ele foi ouvido sem interrupção, recebeu um pedido de desculpas e as opções, com clareza. Saiu com o problema resolvido e o nome de quem o atendeu.",
"Quem reclama ainda acredita em você.",
[
0
]
],
[
"A verdade dentro do provador",
[
"A cortina abre. A cliente se vira para você com expectativa nos olhos: “Ficou bom?”. Você olha. Não ficou.",
"Dizer “ficou ótimo” é fácil e fecha a venda agora. Dizer a verdade do jeito errado machuca. Existe um terceiro caminho, e ele separa quem vende uma vez de quem tem cliente por anos.",
"A cena é sua. O que você responde?"
],
"Como agir nas situações reais da loja, da sinceridade ao “vou pensar”.",
"Ela saiu sabendo que ali podia pedir opinião. Esse tipo de confiança não aparece no caixa do dia. Aparece no nome dela, na porta, no mês seguinte.",
"Uma venda sincera rende muitas visitas.",
[
1,
2
]
]
],
"indicadores": [
[
"Loja cheia, caixa vazio",
[
"No sábado, a loja parecia uma festa. Gente entrando, provador com fila, equipe correndo. Às 20h, o gerente fechou o caixa e não acreditou: tinha vendido menos do que na terça.",
"“Impossível. Estava lotado.” Estava mesmo. Mas a sensação conta quantas pessoas entraram. Não conta quantas compraram, nem quanto levaram.",
"O número não serve para dar bronca. Serve para mostrar o que os olhos não viram na correria."
],
"O que cada indicador de venda revela e como eles se juntam em uma conta só.",
"Com três números lado a lado, a história apareceu: muito movimento, poucas vendas, fila no provador. O problema não era a equipe. Era a espera.",
"A sensação engana. O número aponta para onde olhar.",
[
2
]
],
[
"As faltas dobraram. E agora?",
[
"O relatório chegou com um número em vermelho: as faltas do setor dobraram em um mês. A primeira reação foi pedir uma reunião para “dar um aperto”.",
"Antes, o líder fez algo simples: olhou os dias. Quase todas eram na segunda-feira, no turno da manhã, desde a mudança da escala.",
"Atrás de cada número de pessoas, existem pessoas. O indicador abre a pergunta. Quem responde é a conversa."
],
"O que mostram turnover e absenteísmo e como ler sem julgar.",
"A nova escala tirou o único ônibus que chegava a tempo. Um ajuste de vinte minutos resolveu o que nenhuma advertência resolveria.",
"Antes de cobrar o número, entenda a história dele.",
[
1
]
],
[
"Cinco ações, nenhum resultado",
[
"A conversão caiu, e a gerente reagiu com força total: mudou a vitrine, trocou a escala, criou uma promoção, refez o discurso de venda e rearrumou os provadores. Tudo na mesma semana.",
"A conversão subiu um pouco. Ótimo! Por quê? Ninguém sabia. E, sem saber, não dava para repetir.",
"Quem mexe em tudo se cansa. Quem mexe em uma coisa por vez aprende."
],
"Como sair do número e chegar a uma ação que se consegue medir.",
"No mês seguinte, ela testou só uma mudança: uma pessoa fixa no provador, por duas semanas. O número subiu, e dessa vez ela sabia exatamente o motivo.",
"Uma ação, um responsável, um prazo. Depois, a próxima.",
[
0
]
],
[
"O recorde que era um alerta",
[
"O ticket médio bateu recorde. Teve foto no grupo e aplauso. Só que, na mesma semana, a conversão despencou, e quase ninguém comentou.",
"O movimento era o mesmo de sempre. Só que menos gente saía com sacola, e quem comprava levava as peças mais caras. O recorde contava a história de poucos clientes.",
"Um número bonito pode esconder um feio. Por isso, eles precisam ser lidos juntos, como quem lê uma frase inteira, e não uma palavra só."
],
"Como ler os indicadores em conjunto e levar isso para uma reunião de 15 minutos.",
"Faltavam os tamanhos médios. Quem não achava o seu saía sem dizer nada. Com a reposição, a conversão voltou, e o recorde deixou de esconder um problema.",
"Número sozinho conta meia verdade.",
[
2
]
]
],
"avaliacao": [
[
"“Você é ótimo.” Ótimo em quê?",
[
"Foram doze meses de trabalho resumidos em uma frase: “Você é ótimo, continue assim”. O colaborador sorriu, agradeceu e saiu sem saber o que continuar.",
"Na sala ao lado, outra pessoa ouviu: “Falta atitude”. Também saiu sem saber o que fazer. Uma ganhou um elogio vazio. A outra, uma crítica vazia.",
"Avaliação boa funciona como espelho: a pessoa se enxerga no que é dito, porque reconhece os fatos."
],
"Para que serve a avaliação e como trocar impressões por evidências.",
"No ciclo seguinte, a frase foi: “Em maio, você avisou da falta de material dois dias antes, e a produção não parou”. Ele não só entendeu. Fez de novo.",
"Adjetivo agrada ou machuca. Fato ensina.",
[
0
]
],
[
"O cérebro adora um atalho",
[
"Ele chegou atrasado na primeira semana, em janeiro. Em novembro, já era um dos mais pontuais. Na hora da nota, o gestor escreveu: “precisa melhorar a pontualidade”.",
"Não foi má-fé. Foi a primeira impressão, que ficou colada na memória e fez dez meses de fatos desaparecerem.",
"Todos temos vieses. Quem acredita que não tem é quem corre mais risco. A saída não é ser perfeito: é ter um método que nos proteja de nós mesmos."
],
"Quais são as armadilhas mais comuns e como se proteger delas.",
"O gestor abriu os registros do ano, leu tudo de novo e mudou a nota. Levou vinte minutos e evitou uma injustiça que duraria muito mais.",
"Desconfie da nota que você deu rápido demais.",
[
0
]
],
[
"A conversa que ele adiou três vezes",
[
"Estava marcada para terça. Passou para quinta. Depois, para “semana que vem”. O gestor sabia que a conversa seria difícil e foi empurrando.",
"Do outro lado, o colaborador percebeu. Em cada adiamento, imaginou uma notícia pior. Quando a conversa enfim aconteceu, ele já chegou na defensiva.",
"Devolutiva difícil não fica mais fácil com o tempo. Fica mais fácil com preparo."
],
"Como preparar, conduzir e fechar uma devolutiva que gera mudança.",
"O gestor pediu a autoavaliação primeiro, mostrou dois fatos e ouviu a discordância sem disputar. Terminaram com uma ação, um prazo e a data da próxima conversa.",
"Clareza com respeito é a forma mais honesta de cuidado.",
[
1
]
],
[
"Um ano excelente e um erro em novembro",
[
"Otávio teve onze meses de um trabalho exemplar. Em novembro, errou feio, e todos ficaram sabendo. A avaliação é em dezembro.",
"O erro é recente, está fresco e faz barulho. Os onze meses são silenciosos. Qual dos dois vai segurar a caneta na hora da nota?",
"A decisão é sua. E Otávio vai se lembrar dela por muito tempo."
],
"Como aplicar tudo em um caso real, inclusive quando vem a pergunta que ninguém quer responder.",
"A avaliação mostrou o ano inteiro: o que ele construiu, o erro, o que aprendeu. Otávio saiu sabendo que foi visto por completo. É assim que se avalia alguém com justiça.",
"Avalie o filme, não a última cena.",
[
1,
2
]
]
],
"inovacao": [
[
"A melhor ideia do ano custou uma fita adesiva",
[
"Durante meses, a equipe perdeu tempo procurando a caixa certa. Falou-se em sistema novo, em consultoria, em reforma. Tudo caro, tudo para depois.",
"Um dia, quem trabalhava na separação colou fitas coloridas nas prateleiras. Uma cor para cada tipo de peça. Em uma manhã, a procura diminuiu.",
"Inovar não é ter a ideia mais brilhante. É resolver um problema de verdade de um jeito melhor. E quem vive o problema costuma estar mais perto da solução."
],
"O que é inovar no dia a dia e por que tudo começa por descrever bem o problema.",
"A fita colorida continua lá. Ninguém chamou de inovação na época. Só perceberam quando outro setor pediu para copiar.",
"Apaixone-se pelo problema. A solução aparece.",
[
0
]
],
[
"O sábado em que mudaram tudo",
[
"A ideia era ótima: um novo layout para a loja inteira. A empolgação era tanta que resolveram fazer no sábado de maior movimento do mês.",
"Clientes perdidos, equipe perdida, peças perdidas. No domingo, voltaram tudo para o lugar e concluíram: “layout novo não funciona”.",
"A ideia podia ser boa. O teste é que foi grande demais. Quando se aposta tudo de uma vez, um tropeço enterra até uma ideia certa."
],
"Como testar pequeno, barato e rápido, para aprender sem se machucar.",
"Meses depois, mudaram só um canto, em uma terça tranquila, medindo antes e depois. O teste mostrou um ajuste. Aí, sim, a mudança completa deu certo.",
"Erre pequeno, aprenda rápido, cresça com segurança.",
[
1
]
],
[
"Não tem tecido suficiente. Que sorte",
[
"Restavam onze pedaços de linho, nenhum do mesmo tamanho. Para fazer a peça planejada, faltava tecido. A primeira reação foi frustração.",
"Então a pergunta virou do avesso. Em vez de “do que eu preciso?”, alguém perguntou: “o que dá para fazer com isto aqui?”.",
"Na moda circular, o limite não é inimigo da criação. É o ponto de partida. As ideias mais originais nascem justamente onde falta alguma coisa."
],
"Como usar limites, clientes e causas como fonte de ideias.",
"Os onze pedaços viraram uma peça assimétrica que ninguém teria desenhado com tecido sobrando. O que faltava foi o que a tornou única.",
"Troque “do que eu preciso?” por “o que eu tenho?”.",
[
1
]
],
[
"O teste deu certo. Mais ou menos",
[
"Primeira semana de teste do novo jeito de separar as peças. O tempo caiu, e a equipe comemorou. Aí alguém trouxe o outro número: os erros de cor aumentaram.",
"Dá para fingir que não viu. Dá para desistir de tudo. Ou dá para fazer o que quem inova de verdade faz: olhar para o resultado inteiro, sem se apegar à própria ideia.",
"O laboratório está aberto, e a decisão é sua."
],
"Como escrever um teste, gerar ideias em grupo e decidir com o resultado na mão.",
"Um ajuste na etiqueta de cor, testado por mais uma semana, resolveu os erros sem perder o tempo ganho. A segunda versão foi melhor do que a primeira, como quase sempre acontece.",
"Resultado misto não é fracasso. É a próxima versão pedindo passagem.",
[
2
]
]
],
"lentes": [
[
"O herói cansado",
[
"Valter resolve tudo. Falta sacola? Ele busca. O sistema travou? Ele reinicia. Um cliente reclamou? Ele atende. No fim do dia, está exausto e orgulhoso: “sem mim, isto aqui para”.",
"A frase tem um problema escondido. Se tudo para sem ele, então nada foi construído. E as sacolas vão faltar de novo na semana que vem.",
"Apagar incêndio dá sensação de utilidade. Descobrir quem deixa o fogão ligado muda a história."
],
"Quais são as três formas de olhar para o mesmo problema e quando usar cada uma.",
"Valter parou meia hora e combinou um aviso de estoque mínimo. Desde então, as sacolas não faltaram mais. Ele deixou de ser herói e virou líder.",
"Quem só apaga incêndio nunca descobre onde começa o fogo.",
[
0
]
],
[
"A decisão tomada no corredor",
[
"“Pode fazer?”, perguntaram, andando. “Pode”, ele respondeu, andando também. Foram quatro segundos.",
"A decisão custou duas semanas de retrabalho, porque ninguém perguntou quem seria afetado. Não faltou inteligência. Faltou uma pausa.",
"Nem toda decisão pede reunião. Mas toda decisão merece uma pergunta: se der errado, dá para desfazer?"
],
"Como decidir melhor, mesmo com pressa, e quais armadilhas evitar.",
"Hoje ele responde: “É para agora ou pode esperar uma hora?”. Quase sempre pode. E quase sempre, nessa hora, aparece uma opção melhor.",
"Decida rápido o que dá para desfazer. Pense bem no resto.",
[
1
]
],
[
"A meta estava na parede. Ninguém sabia o que era",
[
"O quadro era bonito: “Ser referência em moda circular”. Ficava ao lado do relógio de ponto. Perguntaram a uma pessoa do estoque o que aquilo mudava no dia dela. “Nada, eu separo caixa.”",
"Ela separava, sem saber, o material que virava a peça mais vendida da loja. A estratégia passava pelas mãos dela todos os dias, e ninguém tinha contado.",
"Estratégia que não chega à segunda-feira é só decoração."
],
"Como traduzir o objetivo maior em rotina e proteger as prioridades.",
"O líder levou uma peça pronta até o estoque e mostrou onde estava o tecido que ela tinha separado. A partir dali, as caixas nunca mais foram “só caixas”.",
"Explique o porquê, e o como melhora sozinho.",
[
1
]
],
[
"O pedido chegou na quinta. O evento é no sábado",
[
"A diretoria quer um evento no sábado. A ideia é boa. A equipe já fez hora extra na semana passada, e você sabe que o “sim” automático vai sair caro.",
"Dizer “não dá” fecha a conversa. Dizer “claro” fecha os olhos. Entre os dois, existe a resposta de quem pensa com as três lentes.",
"Respire. A sala de decisões é sua."
],
"Como reservar tempo para pensar, comunicar uma decisão e negociar com clareza.",
"Você mostrou a carga da equipe, propôs um formato menor e perguntou qual entrega podia esperar. A diretoria escolheu, com informação na mão. Ninguém foi pego de surpresa.",
"Líder não entrega só respostas. Entrega opções.",
[
2
]
]
],
"soft": [
[
"Ele disse “tudo bem”. Não estava",
[
"Marcos respondeu “tudo bem” olhando para o chão. A líder, digitando no celular, ouviu as palavras e perdeu a resposta.",
"Duas semanas depois, ele disse de outro jeito: “Não estou dando conta”. Foi preciso coragem para falar. Agora era preciso presença para ouvir.",
"Ouvir é automático. Escutar é uma decisão: largar o que está na mão, olhar e aguentar o silêncio até a outra pessoa terminar."
],
"O que é escuta de verdade e como a empatia funciona sem abrir mão dos limites.",
"A líder guardou o celular e perguntou: “Me conta o que está mais pesado”. Ele falou por cinco minutos. Ela falou por um. Foi a conversa mais útil do mês.",
"A pessoa percebe quando você escuta com o corpo inteiro.",
[
1
]
],
[
"O bom-dia que estragou a manhã",
[
"Ele entrou sem cumprimentar ninguém. Tinha brigado com o banco no telefone. A equipe não sabia disso. Só viu o rosto fechado e concluiu: “o que foi que a gente fez?”.",
"Às nove, todos falavam baixo. Às dez, ninguém mais perguntava nada. Um erro pequeno passou, porque ninguém quis incomodar.",
"Emoção de líder se espalha como cheiro de café. A diferença é que você pode escolher o que vai servir."
],
"Como perceber a emoção antes de reagir e influenciar sem depender do cargo.",
"No dia seguinte, ele avisou logo na chegada: “Estou preocupado com um assunto meu, não é com vocês”. Foram dez segundos. O ambiente respirou.",
"Você não controla o que sente. Escolhe o que faz com isso.",
[
0
]
],
[
"Seis pessoas talentosas e nenhum time",
[
"Cada um fazia bem a sua parte. A peça saía bonita da costura e parava na revisão, que não sabia da urgência. A revisão liberava, e a loja não tinha espaço. Todos certos, e o resultado errado.",
"“Eu fiz o meu” era a frase mais repetida da semana. É uma frase verdadeira. E é exatamente o que separa um grupo de uma equipe.",
"Time não é gente boa no mesmo lugar. É gente que sabe do que o outro precisa para acertar."
],
"O que faz um grupo virar equipe e por que a segurança para falar muda o resultado.",
"Bastaram cinco minutos por dia, em pé, com uma pergunta só: “O que você precisa de alguém daqui hoje?”. As peças pararam de esperar.",
"Fazer a sua parte é o começo. Passar bem a bola é o jogo.",
[
0
]
],
[
"Você errou com Nelson. E todo mundo viu",
[
"Foi um dia ruim. Nelson fez uma pergunta simples, e a sua resposta saiu atravessada, na frente de todos. O silêncio que veio depois você ainda lembra.",
"Ninguém comentou nada. Mas, na reunião seguinte, Nelson não abriu a boca. E outros dois também falaram menos.",
"Todo líder erra. O que a equipe guarda na memória não é o erro. É o que veio depois dele."
],
"Como pedir desculpas, dar voz aos mais quietos e reconstruir a confiança. O próximo passo é seu.",
"Você reconheceu o erro diante das mesmas pessoas que o viram e abriu espaço para Nelson falar. A ideia dele resolveu um problema antigo. Quase se perdeu por causa de uma resposta atravessada.",
"Desculpa boa não tem “mas”.",
[
1,
2
]
]
],
"inspira": [
[
"Duas pessoas, a mesma costura",
[
"Perguntaram a duas pessoas do ateliê o que elas faziam. A primeira respondeu: “Costuro bolso”. A segunda, na máquina ao lado: “Dou uma vida nova a roupas que iam para o lixo”.",
"Mesma máquina, mesmo bolso, mesma hora do dia. Adivinhe qual das duas percebia primeiro um ponto fora do lugar?",
"A diferença não estava no salário nem no talento. Estava em alguém, um dia, ter explicado para que aquilo servia."
],
"Como dar sentido ao trabalho de todo dia, sem discurso pronto.",
"O líder passou a levar as fotos dos clientes usando as peças, com autorização, para o ateliê. A primeira pessoa olhou uma delas e disse: “Esse bolso é meu”.",
"Ninguém se apaixona por tarefa. As pessoas se apaixonam por motivo.",
[
0
]
],
[
"Sérgio parou de cantar",
[
"Sérgio cantava enquanto trabalhava. Desafinado, alegre, conhecido por todos. Numa segunda-feira, não cantou. Na terça, também não.",
"O líder pensou em uma premiação, um lanche, uma frase motivacional no grupo. Antes de comprar o bolo, resolveu perguntar.",
"Muita gente tenta acender a motivação dos outros. Às vezes, basta descobrir o que a está apagando."
],
"O que move as pessoas de verdade e o que tira a vontade delas.",
"Sérgio fazia a mesma coisa há quatro anos e se sentia parado. Vocês combinaram um novo aprendizado, com data para começar. Na sexta, alguém ouviu um refrão desafinado no fundo do ateliê.",
"Antes de motivar, pare de desmotivar.",
[
1
]
],
[
"“Parabéns, equipe!” E ninguém se sentiu parabenizado",
[
"A mensagem chegou às 18h: “Parabéns, equipe! Vocês são demais!”. Doze pessoas viram. Três reagiram com um dedo para cima. Ninguém sabia o que tinha feito de bom.",
"No mesmo dia, uma pessoa tinha ficado de joelhos no provador para acertar a barra de um cliente apressado. Ninguém comentou.",
"Elogio genérico é como roupa de tamanho único: serve em todos e não veste bem em ninguém."
],
"Como reconhecer de um jeito que a pessoa lembre daqui a um ano.",
"No dia seguinte, o líder foi até ela: “Vi você acertar aquela barra. O cliente saiu dizendo que nunca foi tão bem atendido”. Ela contou para a família no jantar.",
"Reconhecer é provar que você estava olhando.",
[
1
]
],
[
"A meta não veio. A equipe está olhando para você",
[
"Último dia do mês, loja fechada. O número final aparece na tela: faltou pouco, mas faltou. Ninguém fala. Um a um, todos olham para você.",
"Você pode culpar o mercado. Pode dizer que está tudo ótimo. Pode cobrar ali mesmo, com todos cansados.",
"É nos dias ruins que a equipe descobre que tipo de líder tem. O próximo minuto é seu."
],
"Como contar histórias que marcam e inspirar quando o dia não ajuda.",
"Você disse a verdade, reconheceu o esforço e combinou um primeiro passo para a manhã seguinte. Ninguém saiu feliz com o número. Todos saíram com vontade de voltar.",
"Inspirar não é animar. É dar um próximo passo.",
[
2
]
]
],
"transforma": [
[
"O chefe que saiu de férias",
[
"Dois gerentes tiraram férias no mesmo mês. Na loja do primeiro, o telefone dele tocou onze vezes no primeiro dia. Na do segundo, nenhuma.",
"O primeiro contava isso com orgulho: “eles não vivem sem mim”. O segundo voltou e encontrou um processo melhor do que o que tinha deixado.",
"Um tinha seguidores. O outro tinha formado gente capaz de decidir. É dessa diferença que trata a liderança transformacional."
],
"O que separa trocar de transformar e quais são os quatro pilares.",
"O segundo gerente não fez mágica. Passou meses perguntando “o que você faria?” antes de responder. Quando saiu, a equipe já sabia.",
"Seu sucesso aparece quando você não está na sala.",
[
0
]
],
[
"“Sempre foi assim”",
[
"Uma pessoa nova pergunta por que as peças são separadas por fornecedor, se a loja vende por tamanho. Alguém responde: “Sempre foi assim”.",
"Ela se cala. Em um mês, já não pergunta mais nada. Em três, vai repetir a mesma frase para quem chegar.",
"“Sempre foi assim” é a forma mais educada de fechar uma porta. E, atrás dela, às vezes está a melhor ideia do ano."
],
"Como abrir espaço para perguntas, ideias e erros que ensinam.",
"O líder disse: “Boa pergunta. Vamos testar em uma arara?”. O teste mostrou que ela tinha razão em parte. E a parte certa já valeu a semana.",
"Quem chega novo enxerga o que o costume escondeu.",
[
1
]
],
[
"A mudança anunciada às 17h58",
[
"O comunicado chegou dois minutos antes do fim do expediente: “A partir de amanhã, o processo muda”. Sem motivo, sem treino, sem ninguém para perguntar.",
"No dia seguinte, metade fez do jeito novo, metade do jeito antigo, e todos reclamaram. Chamaram aquilo de resistência.",
"Não era resistência à mudança. Era resistência a ser mudado sem ser avisado."
],
"Como conduzir uma mudança do primeiro aviso até virar hábito.",
"Na mudança seguinte, a conversa veio antes do comunicado: o motivo, o que mudaria para cada um e uma semana de teste. As mesmas pessoas ajudaram a melhorar o processo.",
"As pessoas apoiam o que ajudam a construir.",
[
0
]
],
[
"Reginaldo disse que não vai usar",
[
"O novo sistema de estoque começa na segunda. Reginaldo, o mais antigo da equipe, cruzou os braços: “Não vou usar”. Quem estava em volta concordou em silêncio.",
"Ele conhece cada prateleira de memória. E todos escutam o que ele diz.",
"Você pode ver um obstáculo. Ou pode ver a pessoa mais importante desse projeto."
],
"Como planejar uma mudança em uma página e transformar resistência em parceria.",
"O que Reginaldo tinha era medo de errar na frente dos outros. Treinou antes, sugeriu ajustes, e foi ele quem ensinou os colegas. O sistema ficou. Desta vez, ficou mesmo.",
"Quem mais resiste pode ser quem mais conhece.",
[
2
]
]
],
"auto": [
[
"O elogio que escondia uma lacuna",
[
"“Ninguém resolve tão rápido quanto você.” Jonas, gerente de loja, ouviu isso por anos e gostava. Até o dia em que perguntou à equipe o que poderia melhorar.",
"Depois de um silêncio, alguém falou: “Você resolve tão rápido que a gente não aprende”.",
"Doeu por um minuto. Depois, fez sentido. O ponto forte dele, usado sem medida, tinha virado o limite do time. Nenhum espelho mostra isso. Só outra pessoa."
],
"Como descobrir as próprias lacunas sem se culpar e usar as suas forças a favor.",
"Jonas começou a esperar um pouco antes de responder. A equipe começou a responder por ele. Os dois lados cresceram com dez segundos de silêncio.",
"Lacuna não é defeito. É endereço.",
[
0
]
],
[
"A frase que ele levou para casa",
[
"“Nas reuniões, você corta as pessoas.” Quem disse foi um colega, em particular, com cuidado. Mesmo assim, a vontade era explicar: “É que o tempo é curto”.",
"Ele quase explicou. Em vez disso, perguntou: “Você lembra de um exemplo?”. O colega lembrou de três.",
"Feedback é um presente mal embrulhado. Quem reclama do papel não chega a ver o que tem dentro."
],
"Como receber feedback, pedir mentoria e aprender com quem já passou por ali.",
"Na reunião seguinte, ele anotou em vez de interromper. No fim, o colega sorriu de longe. Ninguém mais percebeu, e tudo bem.",
"Troque a justificativa por uma pergunta.",
[
1
]
],
[
"Dez minutos por dia",
[
"Ele comprou três livros, assinou dois cursos e montou uma planilha colorida. Em duas semanas, não tinha feito nada, e agora ainda sentia culpa.",
"Uma colega fez diferente: dez minutos por dia, no mesmo horário, sobre um único tema. Sem planilha, sem anúncio.",
"No fim de dois meses, ela conduzia a conversa que ele ainda pretendia estudar. O tamanho do passo importa menos do que a repetição dele."
],
"Como criar um hábito pequeno que continua de pé e melhorar em ciclos.",
"Ele guardou a planilha e escolheu uma coisa só. Começou pequeno a ponto de parecer bobo. Foi a primeira vez que chegou à terceira semana.",
"O pouco repetido vence o muito abandonado.",
[
1
]
],
[
"Na terceira semana, você falhou",
[
"Quinze dias perfeitos. Aí veio a semana de balanço, a loja cheia, uma noite mal dormida. Você pulou um dia. Depois, pulou outro.",
"A voz de dentro já preparou o discurso: “eu sabia que não ia conseguir”. Ela parece realista. Só está cansada.",
"Todo plano encontra uma semana difícil. O que decide o resultado não é a falha. É o que você faz no dia seguinte."
],
"Como montar o seu plano de 30 dias e retomar sem recomeçar do zero.",
"Você diminuiu o passo e voltou no dia seguinte. No fim do mês, tinha praticado na maior parte dos dias. Um mês antes, eram zero.",
"Falhar um dia é humano. Voltar no outro é método.",
[
2
]
]
]
}))v.forEach((h,i)=>CURSOS[k].F[i].h=h);

/* carga horária, em horas: altere em horas.json */
for(const [k,v] of Object.entries({"nr05": 8, "assedio": 2, "coleta": 1.5, "circular": 2, "psico": 2, "avaliacao": 2, "inovacao": 2, "vendas": 2, "indicadores": 2, "auto": 2, "cnv": 2, "pdi": 2, "vd-ie": 2, "vd-cnv": 2, "vd-encanta": 2, "vd-conflito": 2, "vd-excel": 4, "vd-cx": 2, "of-papel": 2, "of-postura": 2, "of-abordagem": 2, "of-respeito": 2, "of-assedio": 2, "of-crise": 2, "lg-receb": 1.5, "lg-triagem": 1.5, "lg-estoque": 1.5, "lg-expedicao": 1.5, "lg-inventario": 1.5, "lg-cargas": 2, "lg-seguranca": 2, "lg-transporte": 2, "lg-reversa": 1.5, "lg-comunica": 1.5, "lg-indicadores": 1.5, "lg-excel": 3, "soft": 1.5, "lentes": 1.5, "inspira": 1.5, "transforma": 1.5}))if(CURSOS[k])CURSOS[k].ch=v;

/* Vídeos do YouTube dentro das fases. Modelo: VIDEOS.coleta={0:['CÓDIGO','Título','Canal']}, onde 0 é a primeira fase.
   O código é o que vem depois de watch?v= no endereço do vídeo. */
const VIDEOS={};
VIDEOS['vd-excel']={0:['GLkOAsBHx2s','Excel para iniciantes, em 25 minutos','Me Ensina'],1:['IHuTfNtWbY4','Como calcular porcentagem no Excel','Excel Sem Stress'],2:['xnjcDHIFXlw','Principais funções: SE, PROCV, SOMASE e CONT.SE','MLK das Planilhas'],3:['Fir5m-0UrJg','Como fazer tabela dinâmica para iniciantes','Curso de Excel Online']};
VIDEOS['lg-excel']={0:['p3lZbKylB-4','Planilha de controle de estoque com entradas e saídas','Excel Extreme'],1:['55GNnBjmKKo','Planilha de estoque: entrada e saída','Matheus do Excel'],2:['Fir5m-0UrJg','Como fazer tabela dinâmica para iniciantes','Curso de Excel Online']};
