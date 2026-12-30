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
const TV='Trilha de Vendedoras';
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

/* Vídeos do YouTube dentro das fases. Modelo: VIDEOS.coleta={0:['CÓDIGO','Título','Canal']}, onde 0 é a primeira fase.
   O código é o que vem depois de watch?v= no endereço do vídeo. */
const VIDEOS={};
VIDEOS['vd-excel']={0:['GLkOAsBHx2s','Excel para iniciantes, em 25 minutos','Me Ensina'],1:['IHuTfNtWbY4','Como calcular porcentagem no Excel','Excel Sem Stress'],2:['xnjcDHIFXlw','Principais funções: SE, PROCV, SOMASE e CONT.SE','MLK das Planilhas'],3:['Fir5m-0UrJg','Como fazer tabela dinâmica para iniciantes','Curso de Excel Online']};
