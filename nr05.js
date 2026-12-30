/* ===== CONTEÚDO: 15 fases. c = cartas de estudo, a = desafios ===== */
const FASES=[
{t:'Ambiente, condições de trabalho e riscos',m:'Olhar atento',c:[
['Tudo começa pelo processo','<b>Processo produtivo</b> é o caminho que a peça percorre até chegar ao cliente. Na moda circular, ele costuma passar por recebimento, triagem, corte, costura, passadoria, estoque e loja. Cada etapa tem máquinas, posturas, produtos e ritmos próprios. Por isso, os riscos também mudam de uma etapa para outra.','Na triagem, o cuidado pode ser com poeira e peso. Na passadoria, com calor e vapor.'],
['Perigo e risco são diferentes','<b>Perigo</b> é a fonte que pode causar dano, como uma lâmina ou um fio solto. <b>Risco</b> é a combinação entre a chance de o dano acontecer e a gravidade dele. O perigo está na coisa. O risco depende de como as pessoas ficam expostas a ela.','Uma tesoura guardada em suporte próprio: o perigo existe, mas o risco é baixo. A mesma tesoura aberta na beira da mesa: o risco sobe.'],
['Os cinco grupos de riscos','<ul><li><b>Físicos:</b> ruído, calor, vibração, radiação.</li><li><b>Químicos:</b> poeiras, vapores, tintas, produtos de limpeza.</li><li><b>Biológicos:</b> vírus, bactérias, fungos.</li><li><b>Ergonômicos:</b> postura, repetição, peso, ritmo.</li><li><b>De acidentes:</b> máquinas sem proteção, piso irregular, eletricidade.</li></ul>A NR-1 também manda gerenciar os <b>fatores psicossociais</b> (jeitos de organizar o trabalho que podem adoecer, como sobrecarga e assédio).','Peças que chegam para reaproveitamento podem ter poeira e mofo: risco químico e biológico na mesma mesa.'],
['Condição de trabalho é mais do que o lugar','Observe quatro pontos: o <b>ambiente</b> (luz, calor, piso), os <b>equipamentos</b>, a <b>tarefa</b> (peso, repetição, postura) e a <b>organização</b> (metas, pausas, orientação recebida). Muitos acidentes nascem da soma de pequenas falhas nesses quatro pontos.','Luz fraca + prazo apertado + agulha gasta = grande chance de furar o dedo.']],
a:[{k:'c',q:'Separe cada situação no grupo de risco certo.',g:['Físico','Químico','Biológico','Ergonômico','Acidente'],i:[['Calor da passadoria',0],['Vapor de produto de limpeza',1],['Mofo em peça recebida',2],['Costurar horas na mesma postura',3],['Fio desencapado no chão',4],['Ruído constante de máquinas',0]],e:'Identificar o grupo ajuda a escolher a prevenção certa.'},
{k:'h',s:'atelie',q:'Toque nos 5 perigos deste ateliê.',e:'Você treinou o olhar. No dia a dia, faça o mesmo ao entrar em qualquer setor.'}],
f:'NR-5, item 5.7.2 a; NR-1, Anexo I e item 1.5.3; material CIPA 2026 da Oficina Muda'},

{t:'Acidentes e doenças do trabalho',m:'Guardião da saúde',c:[
['O que é acidente do trabalho','Pela Lei 8.213/1991, é o que ocorre pelo exercício do trabalho e provoca lesão ou perturbação que cause morte ou perda ou redução da capacidade para o trabalho, mesmo que por um tempo.','Um corte no dedo durante a costura, que impede a pessoa de trabalhar por alguns dias.'],
['Típico e de trajeto','<b>Acidente típico</b> acontece durante a atividade. <b>Acidente de trajeto</b> acontece no caminho entre a casa e o trabalho, em qualquer meio de transporte. A lei equipara os dois a acidente do trabalho.','Queda na escada do estoque: típico. Queda da bicicleta indo para a loja: trajeto.'],
['Doença profissional e doença do trabalho','<b>Doença profissional</b> é produzida pelo trabalho típico de uma atividade. <b>Doença do trabalho</b> é adquirida por causa das condições especiais em que o trabalho é feito. As duas são consideradas acidente do trabalho. Quem define se há relação com o trabalho é o profissional de saúde e a perícia, nunca o designado.','Dor no punho que aparece com movimentos repetitivos precisa de avaliação médica. Seu papel é encaminhar e olhar a condição de trabalho.'],
['Quase acidente é um aviso','<b>Incidente</b> ou quase acidente é o evento que poderia ter machucado alguém, mas não machucou. Ele mostra a falha antes da lesão. Comunicar um quase acidente é um ato de cuidado, não uma denúncia contra o colega.','A caixa caiu da prateleira e não atingiu ninguém. Amanhã pode atingir.']],
a:[{k:'c',q:'Classifique cada acontecimento.',g:['Acidente típico','Acidente de trajeto','Quase acidente'],i:[['Queimadura no ferro de passar',0],['Atropelamento no caminho para o trabalho',1],['Pilha de caixas desabou sem atingir ninguém',2],['Corte na mão com a tesoura durante o serviço',0],['Escorregou, mas conseguiu se segurar',2]],e:'Os três precisam ser comunicados. O quase acidente é a chance de agir antes.'},
{k:'d',q:'<b>Caso fictício.</b> João, costureiro, diz: “Meu punho dói há três semanas, mas não conta para ninguém”. O que você faz?',o:[['Digo que é normal da profissão e que vai passar.',0,'A dor continuou e João acabou afastado. Dor que persiste nunca deve ser tratada como normal.'],['Acolho, oriento a procurar avaliação de saúde, explico por que é importante avisar o RH e observo o posto de trabalho dele.',1,'João foi avaliado cedo e o posto foi ajustado. Você cuidou dele sem expor e sem dar diagnóstico.'],['Digo que ele está com LER e que precisa parar de costurar.',0,'Só o profissional de saúde pode dar diagnóstico. A informação errada assustou João.']]}],
f:'Lei 8.213/1991, arts. 19 a 21; NR-5, item 5.7.2 b'},

{t:'Investigação e análise de acidentes',m:'Detetive da causa',c:[
['Investigar para não repetir','A análise de acidente não procura culpado. Ela procura <b>causas</b>. A NR-1 pede que a análise seja documentada e considere a atividade como ela realmente é feita, o ambiente, os materiais e a organização do trabalho.','“Ele foi descuidado” encerra a conversa. “Por que a proteção estava solta?” abre a solução.'],
['As cinco etapas','<ol><li><b>Atender:</b> socorrer e garantir a segurança.</li><li><b>Comunicar:</b> avisar a liderança e o RH.</li><li><b>Preservar:</b> manter o local como está, sempre que for seguro.</li><li><b>Investigar:</b> ouvir as pessoas e reunir os fatos.</li><li><b>Corrigir:</b> agir na causa e acompanhar.</li></ol>','Fotografe o local, anote o horário e quem estava por perto. Não publique imagens em grupos.'],
['Cinco porquês','É uma técnica simples: pergunte “por quê?” várias vezes, até chegar à causa que, se for corrigida, evita a repetição. O número cinco é uma referência, pode ser menos ou mais.','Escorregou. Por quê? Piso molhado. Por quê? Goteira. Por quê? Telhado sem manutenção. A causa não era a pressa.'],
['Ishikawa e 5W2H','O <b>diagrama de Ishikawa</b> (espinha de peixe) organiza causas em seis grupos: máquina, método, material, mão de obra, meio ambiente e medida. Já o <b>5W2H</b> monta o plano de ação: o quê, por quê, onde, quando, quem, como e quanto custa.','Primeiro o Ishikawa ajuda a enxergar as causas. Depois o 5W2H transforma a solução em tarefa com dono e prazo.']],
a:[{k:'o',q:'Coloque em ordem as etapas depois de um acidente.',i:['Atender a pessoa e garantir a segurança','Comunicar a liderança e o RH','Preservar o local','Investigar causas e fatores','Corrigir e acompanhar'],e:'A vida vem primeiro. Sem preservar o local, a investigação perde informação.'},
{k:'o',q:'Monte os porquês: comece pelo acidente e chegue à causa.',i:['Pedro furou o dedo na agulha','A mão passou perto demais da agulha','O protetor de dedos estava quebrado','A máquina não passou por revisão','Não existe calendário de manutenção'],e:'A causa que evita a repetição é a falta de calendário de manutenção. Trocar só o protetor não bastaria.'},
{k:'q',q:'Qual pergunta ajuda mais em uma investigação?',o:['Quem foi o culpado?','O que, na forma como o trabalho é feito, permitiu que isso acontecesse?','Por que você não prestou atenção?','Quem vai pagar o prejuízo?'],r:1,e:'Perguntas sobre o trabalho revelam causas. Perguntas sobre culpa fazem as pessoas esconderem informação.'}],
f:'NR-1, item 1.5.5.5; NR-5, itens 5.3.1 f e 5.7.2 c; material CIPA 2026 da Oficina Muda'},

{t:'Higiene do trabalho e controle dos riscos',m:'Mestre da proteção',c:[
['O que é higiene do trabalho','É a área que cuida de <b>antecipar, reconhecer, avaliar e controlar</b> agentes do ambiente que podem adoecer as pessoas, como ruído, calor, poeira e produtos químicos. Não é só limpeza.','Antes de comprar um produto novo para tingimento, ler a ficha de segurança dele é antecipar um risco.'],
['A ordem da prevenção','A NR-1 define uma ordem de prioridade:<ol><li><b>Eliminar</b> o fator de risco.</li><li><b>Proteção coletiva</b> (protege todos).</li><li><b>Medidas administrativas</b> ou de organização do trabalho.</li><li><b>Proteção individual</b> (EPI).</li></ol>','Fio atravessado no chão. Eliminar: mudar a tomada de lugar. Só avisar “cuidado com o fio” é a medida mais fraca.'],
['Proteção coletiva e individual','<b>EPC</b> protege todos ao mesmo tempo: proteção de máquina, exaustor, guarda-corpo. <b>EPI</b> protege quem usa: luva, óculos, máscara, protetor de ouvido. O EPI vem por último, ou como complemento, porque não tira o perigo do lugar.','A capa da correia protege qualquer pessoa que passe perto da máquina.'],
['EPI: deveres dos dois lados','<b>A empresa</b> fornece de graça o EPI adequado, com Certificado de Aprovação (CA), orienta o uso e troca quando há dano. <b>O trabalhador</b> usa, conserva e avisa quando estraga.','Luva rasgada não é EPI, é uma falsa sensação de segurança. Peça a troca.']],
a:[{k:'o',q:'Ordene as medidas, da mais forte para a mais fraca.',i:['Eliminar o fator de risco','Proteção coletiva','Medidas administrativas e de organização','Equipamento de proteção individual (EPI)'],e:'Comece sempre perguntando: dá para eliminar?'},
{k:'c',q:'Que tipo de medida é esta?',g:['Eliminar','Coletiva','Administrativa','Individual'],i:[['Substituir o produto tóxico por um sem risco',0],['Instalar exaustor na passadoria',1],['Fazer rodízio de tarefas e pausas',2],['Usar óculos de proteção',3],['Colocar proteção fixa na correia',1],['Treinar o time no uso da máquina',2]],e:'Muitas vezes a solução combina medidas de mais de um tipo.'}],
f:'NR-1, item 1.4.1 g; NR-6; NR-5, item 5.7.2 d; CLT, arts. 166 e 167'},

{t:'Legislação trabalhista e previdenciária',m:'Conhecedor da lei',c:[
['Quem faz o quê na lei','A Constituição garante a redução dos riscos do trabalho (art. 7º, XXII). A CLT diz que <b>a empresa</b> deve cumprir e fazer cumprir as normas de segurança e orientar as pessoas (art. 157). <b>O trabalhador</b> deve observar as normas e colaborar (art. 158).','A recusa sem justificativa em usar o EPI fornecido é ato faltoso. Não fornecer o EPI é falha da empresa.'],
['As NRs em poucas palavras','<b>Normas Regulamentadoras</b> são regras obrigatórias de segurança e saúde. As mais importantes para você: NR-1 (gerenciamento de riscos), NR-5 (CIPA), NR-6 (EPI), NR-12 (máquinas), NR-17 (ergonomia) e NR-23 (incêndio).','Dúvida sobre cadeira e mesa de costura? NR-17. Dúvida sobre proteção da máquina? NR-12.'],
['Direito de interromper o trabalho','Pela NR-1, o trabalhador pode parar a atividade quando, por motivo razoável, vê <b>risco grave e iminente</b> para sua vida e saúde (algo sério, prestes a acontecer). Ele avisa imediatamente o superior. A empresa não pode exigir a volta enquanto o problema não for corrigido.','Máquina dando choque: pare, desligue se for seguro, afaste as pessoas e avise.'],
['CAT e direitos previdenciários','A <b>CAT</b> (Comunicação de Acidente de Trabalho) deve ser feita pela empresa ao INSS até o primeiro dia útil seguinte ao acidente. Em caso de morte, a comunicação é imediata. Quem recebeu auxílio por incapacidade de origem acidentária tem, pela lei, garantia de emprego por pelo menos 12 meses depois que o benefício termina (art. 118).','Acidente na sexta-feira, com segunda útil: a CAT deve ser feita até segunda.']],
a:[{k:'p',q:'Ligue cada norma ao seu assunto.',i:[['NR-1','Gerenciamento de riscos'],['NR-5','CIPA'],['NR-6','EPI'],['NR-12','Máquinas'],['NR-17','Ergonomia']],e:'Você não precisa decorar as normas. Precisa saber onde procurar.'},
{k:'q',q:'Um colega se acidentou na quarta-feira. Quinta é dia útil. Até quando a empresa deve emitir a CAT?',o:['Até o fim do mês','Em até 30 dias','Até quinta-feira','Só se houver afastamento'],r:2,e:'O prazo é o primeiro dia útil seguinte ao acidente. Em caso de morte, a comunicação é imediata.'},
{k:'d',q:'<b>Caso fictício.</b> Marcos percebe que a prensa térmica está dando choque. O prazo da entrega é hoje. Ele chama você. Qual é a sua orientação?',o:[['Terminar o lote com cuidado e avisar amanhã.',0,'O choque ficou mais forte e Marcos se feriu. Nenhum prazo vale esse risco.'],['Parar agora, isolar a máquina e avisar a liderança imediatamente.',1,'A máquina foi bloqueada e consertada. Marcos exerceu um direito previsto na NR-1.'],['Usar um chinelo de borracha e continuar.',0,'Improviso não é proteção. O risco grave continuou presente.']]}],
f:'Constituição, art. 7º; CLT, arts. 157 e 158; NR-1, itens 1.4.2 e 1.4.3; Lei 8.213/1991, arts. 22 e 118'},

{t:'Inclusão de pessoas com deficiência e reabilitados',m:'Construtor de pontes',c:[
['Quem são as pessoas com deficiência e os reabilitados','<b>Pessoa com deficiência</b> tem impedimento de longo prazo (físico, mental, intelectual ou sensorial) que, ao encontrar barreiras, pode dificultar sua participação. <b>Reabilitado</b> é quem passou pela reabilitação profissional do INSS e volta ao trabalho em função compatível.','Muitas vezes o problema não está na pessoa, e sim na barreira que ninguém retirou.'],
['O que a lei garante','A Lei 8.213/1991 (art. 93) obriga empresas com 100 ou mais empregados a reservar de 2% a 5% das vagas. A Lei Brasileira de Inclusão garante igualdade de oportunidades, acessibilidade e <b>adaptação razoável</b> (ajuste necessário que não gere peso desproporcional).','Regular a altura da mesa, trocar um aviso sonoro por luminoso, ajustar uma ferramenta.'],
['Segurança também precisa ser acessível','Pergunte: a pessoa consegue ouvir o alarme, ler o aviso, chegar à saída e usar o EPI? Um plano de emergência que só funciona para alguns não protege todos.','Se o alarme é só sonoro, um colega surdo pode não perceber. Sinal luminoso e um parceiro de apoio resolvem.'],
['Como agir no dia a dia','Pergunte antes de ajudar. Fale direto com a pessoa, não com o acompanhante. Não exponha a condição de saúde de ninguém. Inclua a própria pessoa na decisão sobre a adaptação.','“Como posso te ajudar?” funciona melhor do que decidir por ela.']],
a:[{k:'c',q:'Que tipo de barreira é esta?',g:['Física','De comunicação','De atitude'],i:[['Corredor estreito, por onde a cadeira de rodas não passa',0],['Alarme de incêndio apenas sonoro',1],['“Ele não vai dar conta desse serviço”',2],['Treinamento em vídeo sem legenda',1],['Degrau na entrada, sem rampa',0]],e:'A barreira de atitude costuma ser a mais difícil de ver e a mais barata de retirar.'},
{k:'d',q:'<b>Caso fictício.</b> Carlos volta da reabilitação do INSS com restrição para carregar peso. No primeiro dia, pedem que ele descarregue o caminhão. O que você faz?',o:[['Deixo, porque ele não reclamou.',0,'Carlos se machucou de novo. O silêncio pode ser medo de perder o emprego.'],['Falo na frente de todos que ele é doente e não pode.',0,'Você tentou proteger, mas expôs a condição de saúde dele.'],['Converso com ele em particular e aciono a liderança e o RH para ajustar a tarefa à restrição.',1,'A tarefa foi adequada, sem exposição. Carlos voltou com segurança e respeito.']]}],
f:'Lei 8.213/1991, art. 93; Lei 13.146/2015; NR-5, item 5.7.2 f'},

{t:'Organização e funcionamento da CIPA',m:'Conhecedor da CIPA',c:[
['O que é a CIPA','É a <b>Comissão Interna de Prevenção de Acidentes e de Assédio</b>. Seu objetivo é prevenir acidentes e doenças do trabalho, para que o trabalho combine com a preservação da vida e a promoção da saúde. O tamanho dela depende do número de empregados e do grau de risco do estabelecimento.','O nome mudou com a Lei 14.457/2022, que incluiu a prevenção ao assédio.'],
['Quem participa','Representantes <b>da empresa</b> são indicados por ela. Representantes <b>dos empregados</b> são eleitos por voto secreto. A empresa designa o <b>presidente</b>. Os eleitos escolhem o <b>vice-presidente</b> entre os titulares. O <b>secretário</b> é indicado em cada reunião e faz a ata.','O mandato é de um ano, com direito a uma reeleição.'],
['Reuniões e registros','As reuniões ordinárias são mensais. Micro e pequenas empresas de grau de risco 1 e 2 podem se reunir a cada dois meses, se a CIPA decidir. Há reunião extraordinária em caso de acidente grave ou fatal, ou quando uma das representações pedir. Tudo vai para a ata, e os documentos ficam guardados por pelo menos 5 anos.','Decisão que não está na ata se perde. Decisão sem prazo e sem responsável também.'],
['Proteção do cipeiro eleito','O empregado <b>eleito</b> não pode ser dispensado de forma arbitrária ou sem justa causa, desde o registro da candidatura até um ano depois do fim do mandato. Essa proteção existe para que ele possa apontar riscos sem medo.','Ela não é privilégio pessoal. É garantia para a função.']],
a:[{k:'p',q:'Ligue cada papel à sua definição.',i:[['Presidente','Designado pela empresa, coordena as reuniões'],['Vice-presidente','Escolhido pelos eleitos, substitui o presidente'],['Secretário','Redige a ata da reunião'],['Suplente','Assume quando o titular deixa a vaga']],e:'Cada papel tem uma função. A prevenção depende de todos.'},
{k:'q',q:'Por quanto tempo os documentos da CIPA devem ficar guardados e disponíveis para a inspeção do trabalho?',o:['No mínimo 1 ano','No mínimo 2 anos','No mínimo 5 anos','Só durante o mandato'],r:2,e:'A NR-5 pede no mínimo cinco anos.'},
{k:'q',q:'Em qual situação cabe reunião extraordinária?',o:['Quando a sala estiver livre','Em caso de acidente grave ou fatal, ou a pedido de uma das representações','Só uma vez por ano','Apenas se o presidente quiser'],r:1,e:'A regra está no item 5.6.4 da NR-5.'}],
f:'NR-5, itens 5.1, 5.4, 5.6 e 5.9; Lei 14.457/2022; material CIPA 2026 da Oficina Muda'},

{t:'Atribuições do designado da CIPA',m:'Designado de confiança',c:[
['Quem é o designado','Quando o estabelecimento não precisa constituir CIPA e não é atendido por SESMT (serviço especializado em segurança e medicina do trabalho), a empresa <b>nomeia um empregado</b> para ajudar nas ações de prevenção. A NR-5 chama essa pessoa de <b>representante nomeado</b>. A nomeação é formalizada todo ano.','Você é o ponto de apoio da prevenção na sua unidade.'],
['O que você faz','<ul><li>Observa os ambientes e identifica perigos.</li><li>Ouve os colegas e leva sugestões.</li><li>Acompanha as medidas de prevenção.</li><li>Ajuda na análise de acidentes.</li><li>Apoia campanhas e a prevenção ao assédio.</li><li>Registra e acompanha até o fim.</li></ul>','Uma volta de 15 minutos por semana, com anotação, vale mais do que uma grande inspeção por ano.'],
['O que não é seu papel','Você não substitui o técnico de segurança, o médico ou o RH. Não dá diagnóstico, não aplica punição, não investiga denúncia de assédio sozinho e não conserta máquina sem ser autorizado. A responsabilidade legal pela segurança <b>continua sendo da empresa</b>.','Viu um quadro elétrico aberto? Isole a área e acione a manutenção. Não tente consertar.'],
['Condições para atuar','A empresa deve treinar o representante nomeado e dar meios para a prevenção acontecer: tempo, informação e acesso à liderança. Se algo te impede de atuar, comunique o RH por escrito.','Combine com a sua liderança um horário fixo para as rondas.']],
a:[{k:'c',q:'É papel do designado?',g:['É meu papel','Não é meu papel'],i:[['Avisar a liderança sobre uma proteção solta',0],['Dar advertência a um colega',1],['Ouvir sugestões do time',0],['Dizer qual doença o colega tem',1],['Acompanhar se a correção foi feita',0],['Consertar a parte elétrica por conta própria',1]],e:'Conhecer o limite protege você e protege o time.'},
{k:'d',q:'<b>Caso fictício.</b> Você avisou sobre a escada quebrada há 15 dias. Nada mudou. E agora?',o:[['Já avisei, então fiz a minha parte.',0,'Rafael subiu na escada e caiu. Avisar é o começo, acompanhar é o papel.'],['Retiro a escada de uso com a liderança, registro por escrito, peço prazo e responsável e, se não andar, levo ao RH.',1,'A escada foi bloqueada no mesmo dia e trocada na semana seguinte.'],['Faço uma postagem reclamando da empresa.',0,'O risco continuou lá. O caminho é registrar, cobrar e escalar pelos canais certos.']]}],
f:'NR-5, itens 5.4.13 a 5.4.15 e 5.7.1; CLT, art. 157'},

{t:'Identificação de perigos e avaliação de riscos',m:'Avaliador de riscos',c:[
['Três perguntas para começar','<ol><li>O que aqui pode machucar ou adoecer alguém?</li><li>Quem pode ser atingido, e como?</li><li>O que já existe de proteção, e ela funciona?</li></ol>Observe o trabalho <b>real</b>, do jeito que é feito, e não só o que está no papel.','O manual diz que a proteção fica fechada. Na prática, ela fica aberta porque atrapalha o tecido. É isso que precisa ser visto.'],
['Avaliar é combinar duas coisas','A NR-1 pede que o nível de risco combine a <b>severidade</b> (o tamanho do dano) com a <b>probabilidade</b> (a chance de acontecer). O resultado mostra o que vem primeiro.','Corte leve que acontece todo dia e queda grave que pode acontecer uma vez pedem atenções diferentes.'],
['Matriz de risco','É uma tabela que cruza probabilidade e severidade. Cada empresa define a sua no PGR. A que usamos aqui é um <b>exemplo didático</b> de três níveis: baixo, médio e alto. Quanto maior o nível, mais rápida a ação.','Risco alto: parar e agir agora. Médio: plano com prazo curto. Baixo: manter o controle e observar.'],
['Acompanhar as medidas','Depois da correção, volte ao local. A medida foi feita? Está funcionando? Criou um novo risco? Pergunte a quem usa.','O tapete antiderrapante resolveu o escorregão, mas a borda levantou e virou tropeço. Só quem voltou lá percebeu.']],
a:[{k:'m',q:'Use a matriz didática: marque onde cada situação se encaixa.',i:[['Raramente acontece e causa só um arranhão',0,0],['Acontece quase todo dia e pode causar a perda de um dedo',2,2],['Pode acontecer às vezes e causa afastamento de alguns dias',1,1]],e:'O nível orienta a prioridade. Na dúvida entre dois níveis, escolha o mais alto e peça apoio técnico.'},
{k:'q',q:'Qual é a melhor forma de conhecer o risco de uma tarefa?',o:['Ler só o manual','Observar a tarefa real e conversar com quem faz','Perguntar apenas ao gerente','Esperar o primeiro acidente'],r:1,e:'Quem faz o trabalho conhece detalhes que o papel não mostra.'}],
f:'NR-1, itens 1.5.3 e 1.5.4; NR-5, item 5.3.1 a'},

{t:'Participação no PGR',m:'Parceiro do PGR',c:[
['O que é o PGR','<b>PGR</b> é o Programa de Gerenciamento de Riscos. Ele registra como a empresa identifica, avalia e controla os riscos. Faz parte do <b>GRO</b> (Gerenciamento de Riscos Ocupacionais), que é o processo contínuo de cuidar dos riscos.','GRO é o que se faz. PGR é onde isso fica registrado.'],
['Dois documentos principais','<b>Inventário de riscos:</b> descreve processos, perigos, possíveis danos, pessoas expostas, proteções existentes e a avaliação. <b>Plano de ação:</b> diz o que será feito, com cronograma, responsáveis, forma de acompanhar e de medir o resultado.','O inventário responde “o que temos?”. O plano responde “o que vamos fazer?”.'],
['Riscos psicossociais entram no PGR','Desde 26 de maio de 2026, a NR-1 inclui de forma expressa os <b>fatores de risco psicossociais relacionados ao trabalho</b>. São exemplos: sobrecarga, metas impossíveis, falta de apoio, conflitos e assédio. O foco é a organização do trabalho, e não a vida pessoal de alguém.','Observe: falta de pausa, mudança de prazo sem aviso, gritos no setor.'],
['Como você participa','Leve a percepção de quem trabalha no local, confira se o inventário mostra a realidade da unidade, acompanhe os prazos do plano e avise quando algo muda: máquina nova, produto novo, mudança de layout.','Chegou uma máquina de corte nova? O inventário precisa ser revisto.']],
a:[{k:'c',q:'Em qual documento do PGR isto aparece?',g:['Inventário de riscos','Plano de ação'],i:[['Descrição dos perigos do setor de corte',0],['Prazo para instalar o exaustor',1],['Grupos de trabalhadores expostos ao calor',0],['Nome do responsável pela correção',1],['Avaliação do nível de risco',0]],e:'O inventário mostra a situação. O plano mostra o que será feito.'},
{k:'o',q:'Ordene o ciclo do gerenciamento de riscos.',i:['Identificar os perigos','Avaliar os riscos','Definir e aplicar as medidas','Acompanhar os resultados e revisar'],e:'É um ciclo: depois de revisar, recomeça.'}],
f:'NR-1, itens 1.5.3, 1.5.5.2 e 1.5.7; NR-5, item 5.3.1'},

{t:'Prevenção ao assédio e à violência no trabalho',m:'Defensor do respeito',c:[
['O que é assédio sexual','É conduta de natureza sexual <b>não desejada</b>, que constrange a pessoa. O Código Penal (art. 216-A) trata como crime constranger alguém para obter vantagem sexual usando a posição de chefia. Outras condutas, como tocar o corpo de alguém sem permissão, também podem ser crime, mesmo entre colegas ou por clientes.','Comentário sobre o corpo, convite insistente depois do “não”, mensagem íntima, toque sem consentimento.'],
['O que é assédio moral','São condutas abusivas que humilham, isolam ou ameaçam a pessoa no trabalho, em geral de forma repetida. Cobrar resultado com respeito, orientar e dar feedback <b>não é</b> assédio.','“Refaça esta costura, por favor, ficou fora da medida” é orientação. “Você é um inútil”, dito todo dia na frente do time, é abuso.'],
['O que a lei exige das empresas com CIPA','A Lei 14.457/2022 pede: regras de conduta divulgadas, procedimento para receber e apurar denúncias com <b>anonimato de quem denuncia</b>, o tema nas atividades da CIPA e ações de capacitação pelo menos a cada 12 meses, para todos os níveis.','Mesmo onde há designado no lugar da CIPA, o respeito e o acolhimento valem para todos.'],
['Como acolher um relato','<ol><li>Ouça em lugar reservado, sem duvidar e sem culpar.</li><li>Não prometa resolver sozinho e não confronte a pessoa acusada.</li><li>Explique os canais e respeite a decisão dela.</li><li>Guarde sigilo e encaminhe ao canal ou ao RH.</li></ol>Em perigo imediato, ligue 190. A Central de Atendimento à Mulher é o 180, e o Disque 100 recebe denúncias de violação de direitos.','“Obrigado por confiar em mim. Você não tem culpa. Posso te mostrar os caminhos?”']],
a:[{k:'c',q:'O que é cada situação?',g:['Conduta abusiva','Gestão com respeito'],i:[['Piada repetida sobre o corpo de um colega',0],['Feedback em particular, com exemplo e prazo',1],['Ameaçar de demissão quem recusou um convite',0],['Pedir que o serviço seja refeito, explicando o motivo',1],['Isolar alguém de propósito e proibir o time de falar com ele',0]],e:'O que separa os dois é o respeito. Na dúvida, procure o RH.'},
{k:'d',q:'<b>Caso fictício.</b> Uma pessoa do time conta que recebe mensagens íntimas de um colega e pede ajuda. O que você faz?',o:[['Vou falar com o colega agora mesmo, na frente de todos.',0,'A pessoa foi exposta e passou a ter medo. Confrontar pode piorar a situação.'],['Ouço em particular, não julgo, explico o canal de denúncia e o RH, guardo sigilo e pergunto como ela se sente mais segura.',1,'Ela se sentiu acolhida e usou o canal. O caso foi apurado por quem tem essa função.'],['Digo que deve ser brincadeira.',0,'Ela se calou e o assédio continuou. Diminuir o relato também machuca.']]}],
f:'Lei 14.457/2022, art. 23; NR-1, item 1.4.1.1; Código Penal, arts. 215-A e 216-A'},

{t:'Comunicação e participação dos trabalhadores',m:'Voz do time',c:[
['Prevenção se faz junto','A NR-5 diz que cabe aos trabalhadores indicar situações de risco e sugerir melhorias. A NR-1 pede que eles sejam ouvidos sobre os riscos. Quem participa da solução cuida mais dela.','A melhor ideia para organizar o corte pode vir de quem corta todo dia.'],
['Falar de segurança sem dar bronca','Use três passos: <b>o que eu vi</b>, <b>o que pode acontecer</b> e <b>o convite para resolver</b>. Fale em particular, com respeito, e escute o motivo.','“Vi que a proteção está levantada. A agulha pode pegar seu dedo. O que está atrapalhando? Vamos resolver?”'],
['DDS: conversa curta que funciona','<b>DDS</b> é o Diálogo Diário de Segurança: de 5 a 10 minutos, um tema só, perto do posto de trabalho. Comece com uma pergunta, mostre um exemplo e termine com um combinado.','Tema de hoje: fio no chão. Pergunta: onde a gente mais tropeça aqui?'],
['Dar retorno é obrigatório para manter a confiança','Quem avisou um risco precisa saber o que aconteceu com o aviso. Mesmo quando a resposta é “ainda não”, explique o motivo e o prazo.','Um quadro simples com três colunas ajuda: recebido, em andamento, resolvido.']],
a:[{k:'q',q:'Um colega está sem o protetor de ouvido. Qual fala abre a conversa?',o:['“Quer ficar surdo?”','“Vou te denunciar.”','“Vi que você está sem o protetor. Esse ruído pode prejudicar sua audição. Está incomodando?”','“Todo mundo aqui faz errado.”'],r:2,e:'Fato, consequência e pergunta. Talvez o protetor machuque e precise ser trocado.'},
{k:'o',q:'Monte um DDS de 5 minutos.',i:['Abrir com uma pergunta sobre o tema','Mostrar um exemplo do próprio setor','Ouvir as ideias do time','Fechar com um combinado e um responsável'],e:'Um tema por vez. Conversa curta é lembrada.'}],
f:'NR-5, itens 5.3.2 e 5.3.3; NR-1, item 1.5.3.3'},

{t:'Inspeções de segurança',m:'Inspetor de olhos abertos',c:[
['Para que serve a inspeção','Para achar o problema <b>antes</b> do acidente. Ela pode ser de rotina, com data marcada, ou especial, depois de uma mudança, reclamação ou ocorrência.','Mudou o layout do estoque? Faça uma inspeção especial.'],
['O ciclo da inspeção','<ol><li><b>Planejar:</b> definir a área e o checklist.</li><li><b>Inspecionar:</b> olhar condições e ouvir pessoas.</li><li><b>Registrar:</b> escrever o que viu.</li><li><b>Corrigir:</b> definir ação, responsável e prazo.</li><li><b>Acompanhar:</b> voltar e verificar.</li></ol>','Sem o último passo, a inspeção vira só papel.'],
['O que olhar na Muda','<ul><li>Saídas e corredores livres.</li><li>Extintores visíveis, desobstruídos e na validade.</li><li>Fios, tomadas e quadros elétricos fechados.</li><li>Proteção de máquinas e ferramentas guardadas.</li><li>Pilhas de caixas estáveis e escadas em bom estado.</li><li>Luz, ventilação e temperatura.</li><li>Postura e altura das mesas.</li></ul>','Use a mesma ordem toda vez, para não esquecer nenhum ponto.'],
['Registrar bem','Escreva <b>onde</b>, <b>o quê</b> e <b>qual é o risco</b>. Evite palavras vagas. Fotografe o local, sem expor pessoas.','Vago: “estoque ruim”. Claro: “Estoque, corredor 2: caixas empilhadas acima da prateleira, risco de queda”.']],
a:[{k:'h',s:'estoque',q:'Inspecione o estoque: toque nos 5 problemas.',e:'Agora cada achado precisa de registro, responsável e prazo.'},
{k:'c',q:'Este registro está claro ou vago?',g:['Claro','Vago'],i:[['Loja, provador 2: lâmpada queimada, risco de tropeço no degrau',0],['Tem coisa errada na costura',1],['Extintor do corredor A com caixas na frente, acesso bloqueado',0],['Pessoal precisa ter mais cuidado',1]],e:'Um registro claro permite que outra pessoa resolva sem precisar perguntar.'}],
f:'NR-5, item 5.3.1 c; material CIPA 2026 da Oficina Muda'},

{t:'Comunicação e registro de acidentes e incidentes',m:'Registro em dia',c:[
['Nos primeiros minutos','<ol><li>Proteja o local e a si mesmo.</li><li>Chame socorro: <b>SAMU 192</b> ou <b>Bombeiros 193</b>.</li><li>Não mova a pessoa sem necessidade, a menos que haja perigo imediato.</li><li>Avise a liderança e o RH.</li></ol>','Choque elétrico: desligue a energia antes de tocar na pessoa.'],
['O que vai no relatório','Quatro blocos: <b>dados</b> (quem, função, setor, data e hora), <b>descrição</b> do que aconteceu, <b>causa apurada</b> e <b>ações propostas</b>. Escreva fatos. Dados de saúde são sigilosos.','Fato: “A proteção estava solta às 10h”. Opinião: “Ele é muito distraído”.'],
['A CAT','A empresa emite até o primeiro dia útil seguinte e, em caso de morte, de imediato. A lei não condiciona a comunicação ao afastamento. Se a empresa não emitir, podem fazer isso o próprio acidentado, seus dependentes, o sindicato, o médico que atendeu ou uma autoridade pública.','Seu papel é avisar rápido, para que o RH cumpra o prazo.'],
['Acompanhar até o fim','Depois do registro: a causa foi corrigida? O PGR precisa mudar? O time foi avisado do que aprendemos? Conte a lição, nunca o nome.','“Tivemos uma queda por piso molhado. A calha foi consertada e agora há um aviso para limpeza.”']],
a:[{k:'o',q:'Um colega caiu da escada. Coloque as ações em ordem.',i:['Garantir que o local está seguro','Chamar o socorro e apoiar a pessoa','Avisar a liderança e o RH','Preservar o local e anotar os fatos','Acompanhar a correção da causa'],e:'Agir em ordem salva vidas e preserva a informação.'},
{k:'c',q:'Isto é fato ou opinião?',g:['Fato','Opinião'],i:[['O piso estava molhado às 14h20',0],['Ele nunca presta atenção',1],['A escada estava sem uma sapata de borracha',0],['Acho que foi preguiça',1]],e:'No relatório entram fatos. Opinião atrapalha a busca da causa.'},
{k:'q',q:'A empresa não emitiu a CAT. O que é verdade?',o:['Não há mais o que fazer','O próprio acidentado, dependentes, sindicato, médico ou autoridade pública podem emitir','Só o presidente da CIPA pode emitir','É preciso esperar 12 meses'],r:1,e:'Isso está no art. 22 da Lei 8.213/1991 e não livra a empresa da responsabilidade.'}],
f:'Lei 8.213/1991, art. 22; NR-1, item 1.5.5.5; material CIPA 2026 da Oficina Muda'},

{t:'Promoção da prevenção no dia a dia',m:'Líder da prevenção',c:[
['Prevenção é hábito','Campanha chama a atenção. O que muda o ambiente é a rotina: ronda, conversa, correção e retorno. Pequenas ações repetidas criam cultura de cuidado.','Uma melhoria simples por mês são doze por ano.'],
['SIPAT','É a <b>Semana Interna de Prevenção de Acidentes do Trabalho</b>. Pela NR-5, é promovida todo ano pela CIPA, junto com o SESMT onde houver. O designado pode apoiar as ações da sua unidade.','Oficina de alongamento, caça ao risco no setor, roda de conversa sobre respeito, simulado de evacuação.'],
['Plano simples com 5W2H','Responda: <b>o quê, por quê, onde, quando, quem, como</b> e <b>quanto custa</b>. Se faltar “quem” ou “quando”, a ideia não sai do papel.','O quê: refazer a faixa do corredor. Quem: manutenção. Quando: até sexta.'],
['Cuidar da saúde inteira','Prevenção também é pausa, ritmo possível, respeito e pedir ajuda. Se você perceber um colega em sofrimento, ouça, não julgue e indique apoio: RH, serviço de saúde ou o CVV (188), que atende de graça, a qualquer hora.','“Notei você mais quieto. Quer conversar? Posso te ajudar a achar apoio?”']],
a:[{k:'p',q:'Ligue cada pergunta do 5W2H à resposta.',i:[['O quê','Instalar suporte para tesouras'],['Por quê','Evitar cortes na mesa'],['Onde','Setor de corte'],['Quando','Até 30 de março'],['Quem','Líder do setor'],['Como','Fixar o suporte na lateral da mesa']],e:'Com dono e prazo, a ideia vira ação.'},
{k:'d',q:'<b>Caso fictício.</b> Você quer reduzir cortes no ateliê e tem pouco orçamento. Por onde começa?',o:[['Coloco um cartaz “Cuidado!” e pronto.',0,'O cartaz sumiu na paisagem e os cortes continuaram.'],['Vejo onde os cortes acontecem, ouço o time, testo um suporte para tesouras e acompanho por um mês.',1,'Os cortes diminuíram e o time adotou a ideia, porque ajudou a criá-la.'],['Espero o orçamento do ano que vem.',0,'O risco não espera. Muita prevenção custa pouco.']]}],
f:'NR-5, item 5.3.1 d e i; material CIPA 2026 da Oficina Muda'}];

/* prova final: [pergunta, opções, certa, fase] */
const PROVA=[
['Qual frase descreve melhor o risco?',['A fonte que pode causar dano','A combinação entre a chance de o dano acontecer e a gravidade dele','Um acidente que já aconteceu','O uso de EPI'],1,0],
['Uma caixa caiu e não atingiu ninguém. O que isso é, e o que fazer?',['Não é nada, seguir o trabalho','Quase acidente: comunicar e corrigir a causa','Acidente de trajeto: emitir a CAT','Doença do trabalho: chamar o médico'],1,1],
['Qual é o objetivo da investigação de um acidente?',['Encontrar o culpado','Definir a punição','Encontrar as causas e evitar que se repita','Cumprir uma formalidade'],2,2],
['Qual medida vem primeiro na ordem de prevenção?',['Entregar EPI','Eliminar o fator de risco','Colocar um aviso','Fazer rodízio'],1,3],
['Diante de risco grave e iminente, o trabalhador pode:',['Continuar até o fim do turno','Parar a atividade e avisar imediatamente o superior','Parar só com autorização por escrito','Trocar de lugar com um colega'],1,4],
['O alarme de incêndio é apenas sonoro e há um colega surdo na equipe. O que propor?',['Nada, os outros avisam','Transferir o colega','Sinal luminoso e um combinado de apoio na evacuação','Pedir que ele fique atento'],2,5],
['Desde quando e até quando vale a proteção do cipeiro eleito contra dispensa sem justa causa?',['Só durante o mandato','Do registro da candidatura até um ano após o fim do mandato','Da posse até 5 anos depois','Durante o mês da eleição'],1,6],
['O que faz parte do papel do designado?',['Aplicar advertências','Dar diagnóstico de doença','Identificar perigos, ouvir o time e acompanhar as correções','Consertar a parte elétrica'],2,7],
['O nível de risco combina:',['Preço e prazo','Severidade e probabilidade','Idade e função','Setor e turno'],1,8],
['No PGR, onde ficam o cronograma e os responsáveis pelas medidas?',['No inventário de riscos','No plano de ação','Na ata de eleição','Na CAT'],1,9],
['Alguém relata que está sofrendo assédio. Qual é a primeira atitude correta?',['Confrontar o acusado','Pedir provas antes de ouvir','Acolher em particular, guardar sigilo e orientar sobre os canais','Contar ao grupo para proteger todos'],2,10],
['Como falar com um colega que trabalha sem proteção?',['Dar bronca na frente do time','Dizer o que viu, o que pode acontecer e perguntar o que está atrapalhando','Ignorar para não criar atrito','Ameaçar com demissão'],1,11],
['Qual registro de inspeção está mais claro?',['“Estoque perigoso”','“Pessoal descuidado”','“Corredor 2: extintor bloqueado por caixas, sem acesso em caso de fogo”','“Ver depois”'],2,12],
['Qual é o prazo da empresa para emitir a CAT, sem morte?',['Até o primeiro dia útil seguinte ao acidente','Em até 30 dias','Até o fim do ano','Só se o trabalhador pedir'],0,13],
['O que não pode faltar em um plano de ação?',['Uma frase de efeito','Responsável e prazo','O nome do culpado','Um cartaz'],1,14]];

CURSOS.nr05={ft:'palma',n:'Designado da CIPA (NR-05)',p:'seg',ic:'FaShieldAlt',cor:'#713127',d:'Treinamento obrigatório do designado: 15 fases, do ambiente à prevenção no dia a dia.',saud:'Olá, seja <span style="white-space:nowrap">bem-vindo</span> ao treinamento de Designado da CIPA',msg:'de Designado da CIPA (NR-05)',obrig:1,min:11,key:'muda-nr5-v1',F:FASES,P:PROVA};

/* contexto de cada fase: título, história, o que vai entender, desfecho, frase para levar, práticas usadas */
for(const [k,v] of Object.entries({
"nr05": [
[
"O fio que estava ali há três meses",
[
"Todos sabiam do fio atravessado no ateliê. Levantavam o pé ao passar, sem nem pensar. Virou parte do caminho, como um degrau.",
"Numa terça-feira, alguém passou carregando uma pilha de peças que tampava a visão. O pé não levantou.",
"O perigo mais traiçoeiro é aquele com que a gente se acostuma. Ser designado da CIPA é voltar a enxergar o que todos já deixaram de ver."
],
"Como olhar para um ambiente de trabalho e reconhecer perigos e riscos antes do acidente.",
"A pessoa se apoiou na bancada e não caiu. O fio foi preso naquela mesma tarde, em cinco minutos. Cinco minutos que estavam disponíveis havia três meses.",
"Se você já se acostumou a desviar, já devia ter avisado.",
[
1
]
],
[
"“Meu punho dói, mas não conta para ninguém”",
[
"João costura há onze anos. Há três semanas, acorda com o punho dolorido. Não caiu, não bateu, não se cortou. Por isso, acha que não é nada.",
"Ele contou para você em voz baixa, com medo de parecer fraco e de ser visto como problema.",
"Nem todo acidente faz barulho. Alguns chegam devagar, um ponto de costura por vez. Quando alguém confia em você para contar, a prevenção já começou."
],
"O que a lei considera acidente e doença do trabalho e por que o quase acidente importa.",
"João foi avaliado por quem podia avaliar, e o posto de trabalho foi observado. A cadeira e o ritmo mudaram. Ele continua costurando, agora sem esconder a dor.",
"A dor contada cedo dá tempo de cuidar.",
[
1
]
],
[
"“Foi falta de atenção”",
[
"O relatório tinha uma linha: “Colaborador se machucou por falta de atenção. Orientado a ter mais cuidado”. Assinado, arquivado, encerrado.",
"Quarenta dias depois, outra pessoa se machucou na mesma máquina, no mesmo lugar, do mesmo jeito. Também foi “falta de atenção”?",
"Quando duas pessoas tropeçam na mesma pedra, o problema não está nos pés. Investigar é procurar a pedra."
],
"Como investigar para que não se repita, sem caçar culpados.",
"Na segunda investigação, perguntaram “por quê?” até o fim. A proteção da máquina estava solta e atrapalhava a tarefa. Corrigida a causa, não houve terceira vez.",
"Quem procura culpado encontra um nome. Quem procura causa encontra a solução.",
[
0
]
],
[
"A luva não resolve tudo",
[
"O ateliê ficou barulhento com a máquina nova. A solução veio rápido: uma caixa de protetores de ouvido. Problema resolvido?",
"A máquina continuou barulhenta. Quem esquecia o protetor ficava exposto. Quem visitava o setor também. E ninguém se perguntou se dava para reduzir o barulho.",
"O equipamento de proteção individual é importante, mas é a última barreira. Antes dele, existem saídas mais fortes, que protegem até quem se esquece."
],
"O que é higiene do trabalho e em que ordem os riscos devem ser controlados.",
"A máquina foi isolada em outro espaço e recebeu manutenção. O barulho caiu para todos. O protetor continuou em uso, como complemento, e não como desculpa.",
"Primeiro, tire o risco do caminho. Depois, proteja a pessoa.",
[
0
]
],
[
"A prensa deu choque. A entrega é hoje",
[
"Marcos encosta na prensa térmica e sente a descarga. Olha o relógio, olha a pilha de peças, olha para você. “Dá para terminar, só faltam vinte.”",
"É nesse instante que as leis de segurança saem do papel. Elas não foram escritas para atrapalhar a entrega. Muitas nasceram depois que alguém terminou “só mais vinte”.",
"Conhecer a lei dá a você algo valioso nessa hora: a segurança para dizer “para”."
],
"Quem responde por quê na lei, para que servem as NRs e o que é o direito de interromper o trabalho.",
"A prensa foi desligada e sinalizada, e a liderança foi avisada. A entrega atrasou. Marcos foi para casa inteiro.",
"Nenhum prazo vale uma pessoa.",
[
2
]
],
[
"O primeiro dia da volta",
[
"Carlos passou meses em reabilitação. Voltou com uma restrição por escrito: não carregar peso. Chegou cedo, feliz e um pouco nervoso.",
"Às nove, alguém pediu: “Dá uma força aqui com essas caixas?”. Não foi por mal. É que ninguém tinha avisado, e ele ficou sem jeito de recusar.",
"Incluir não é só abrir a porta. É preparar o que existe do lado de dentro."
],
"Quem são as pessoas com deficiência e os reabilitados e como a prevenção precisa servir a todos.",
"A tarefa foi ajustada, a liderança recebeu a orientação, sem expor a saúde de ninguém, e Carlos ajudou a pensar o próprio posto. Ele voltou ao trabalho de verdade.",
"Segurança que não serve para todos não é segurança.",
[
1
]
],
[
"A reunião em que ninguém mandava sozinho",
[
"Na mesma mesa, uma pessoa indicada pela empresa e outra eleita pelos colegas. Uma pensa no custo da mudança. A outra conhece a dor de quem usa a máquina.",
"Elas discordam, conversam e registram em ata. Dali sai a troca de uma escada, uma placa e um treinamento.",
"A CIPA funciona assim: ninguém tem todas as respostas, e é por isso que os dois lados precisam estar ali."
],
"O que é a CIPA, quem participa dela e como funciona.",
"Meses depois, ninguém lembra da reunião. A escada nova continua lá, e ninguém caiu. É esse o tipo de vitória da CIPA: a que não vira notícia.",
"Prevenção boa é aquela que ninguém percebe.",
[
0
]
],
[
"A escada quebrada e a sua assinatura",
[
"Você viu o degrau quebrado, avisou e recebeu um “pode deixar”. Passaram-se quinze dias. A escada continua no mesmo lugar, e alguém acabou de subir nela.",
"Bate a dúvida: insistir é ser chato? Consertar por conta própria? Deixar para lá, já que “eu avisei”?",
"Ser designado não é carregar a segurança da empresa nas costas. É não deixar que um aviso importante morra no caminho."
],
"O que cabe a você, o que não cabe e como acompanhar um risco até o fim.",
"Você registrou por escrito, pediu para retirar a escada de uso e combinou um prazo. Ela saiu do setor no mesmo dia. A nova chegou depois.",
"Avisar é o começo. Acompanhar é o trabalho.",
[
1
]
],
[
"Por onde começar quando tudo parece urgente?",
[
"Você fez uma ronda e voltou com onze anotações: lâmpada queimada, quadro elétrico aberto, cadeira ruim, caixa no corredor. Tudo precisa de atenção. Nada pode ser feito ao mesmo tempo.",
"Quem começa pelo mais fácil fica com a sensação de dever cumprido. E o quadro elétrico continua aberto.",
"Avaliar risco é aprender a ordenar a lista pela pergunta certa: o que pode machucar mais, e com que chance?"
],
"Como identificar perigos e usar uma matriz simples para definir prioridades.",
"O quadro elétrico foi o primeiro da fila. A lâmpada veio depois. As onze anotações viraram um plano com ordem, nome e data.",
"Prioridade não é o que grita mais. É o que machuca mais.",
[
0
]
],
[
"O documento mais vivo da empresa",
[
"No papel, o setor tinha quatro máquinas. Na vida real, eram seis. As duas novas chegaram em agosto, e ninguém avisou quem cuida do PGR.",
"O documento estava impecável. Só não descrevia mais a empresa que existia do outro lado da porta.",
"O PGR não é um arquivo para mostrar à fiscalização. É um mapa. E mapa desatualizado leva as pessoas para o lugar errado."
],
"O que é o PGR, o que há dentro dele e como a sua observação o mantém verdadeiro.",
"Um designado comparou a lista com o setor e enviou uma mensagem de três linhas. As máquinas entraram no inventário, e os cuidados também.",
"Você é os olhos do PGR no lugar onde o trabalho acontece.",
[
1
]
],
[
"A conversa que ela ensaiou por semanas",
[
"Ela esperou todos saírem. Fechou a porta com cuidado e disse: “Posso te contar uma coisa?”. Mostrou o celular. As mensagens eram de um colega, íntimas e insistentes.",
"Até chegar ali, ela pensou em desistir muitas vezes. Pensou que não acreditariam nela. Pensou que diriam que era exagero.",
"Os próximos minutos não vão resolver o caso. Mas podem decidir se ela vai continuar pedindo ajuda."
],
"O que é assédio moral e sexual, o que a lei exige e como acolher um relato.",
"Ela foi ouvida sem perguntas que culpam. Recebeu a informação dos canais e companhia para procurá-los. No fim, disse só: “Obrigada por acreditar”.",
"Você não precisa ter a solução. Precisa ser um lugar seguro.",
[
1
]
],
[
"A bronca que calou o setor",
[
"“Quantas vezes eu tenho que falar para usar o protetor?” A frase ecoou pelo galpão. O colega colocou o protetor na hora. Tirou assim que ficou sozinho.",
"Na semana seguinte, ele viu um vazamento perto da tomada. Pensou em avisar, lembrou da bronca e deixou quieto.",
"Quando a segurança só aparece para brigar, as pessoas aprendem a esconder. Quando ela aparece para conversar, as pessoas aprendem a contar."
],
"Como falar de segurança de um jeito que as pessoas queiram ouvir.",
"Na conversa seguinte, a pergunta foi outra: “O que te incomoda nesse protetor?”. Ele apertava. Trocaram o modelo. E o próximo vazamento foi avisado em dois minutos.",
"Bronca muda o gesto. Conversa muda o hábito.",
[
1
]
],
[
"O que os seus olhos pulam",
[
"Você passa pelo estoque todos os dias. Faça um teste: de memória, onde está o extintor? A saída está livre? Tem alguma caixa acima da última prateleira?",
"É difícil lembrar, e isso é normal. O cérebro economiza energia e deixa de registrar o que é repetido.",
"A inspeção existe para vencer esse piloto automático. É o mesmo lugar de sempre, visto como se fosse a primeira vez."
],
"Como planejar, fazer e registrar uma inspeção que encontra o problema antes do acidente.",
"Quem fez a inspeção com calma encontrou uma saída bloqueada, que centenas de passos tinham ignorado. Liberar levou dez minutos.",
"Olhe de novo. Desta vez, para ver.",
[
0
]
],
[
"Os primeiros três minutos",
[
"Um barulho seco. Um colega no chão, ao pé da escada. Todo mundo corre. Alguém quer levantá-lo. Alguém filma. Alguém grita para chamar ajuda, mas ninguém liga.",
"Não falta vontade de ajudar. Falta ordem. No susto, só lembramos do que já tínhamos aprendido antes.",
"É por isso que você está estudando isto hoje, com calma e sem ninguém no chão."
],
"O que fazer nos primeiros minutos, o que registrar e quando emitir a CAT.",
"Uma pessoa assumiu: isolou o local, pediu que ninguém o movesse, ligou para o 192 e avisou a liderança. O socorro encontrou tudo pronto. O registro, feito no mesmo dia, ajudou a corrigir a causa.",
"Na hora do susto, quem se preparou guia os outros.",
[
0
]
],
[
"O cartaz desbotado",
[
"Na parede do refeitório há um cartaz de segurança de três anos atrás. A cor sumiu, um canto soltou. Ninguém lê. Ninguém lembra quem colocou.",
"No ateliê ao lado, não há cartaz nenhum. Mas, toda segunda, alguém dá uma volta rápida, conversa com quem está ali e resolve uma coisa pequena.",
"Qual dos dois lugares é mais seguro? Prevenção não é uma campanha que passa. É um cuidado que se repete até virar o jeito de trabalhar."
],
"Como manter a prevenção viva o ano todo, com ações simples e possíveis.",
"Você chegou à última fase. O fio do começo da trilha já não passa despercebido pelos seus olhos. Agora, a volta de segunda-feira é com você.",
"Cuidado que se repete vira cultura.",
[
1
]
]
]
}))v.forEach((h,i)=>CURSOS[k].F[i].h=h);
CURSOS.nr05.ch=8;
