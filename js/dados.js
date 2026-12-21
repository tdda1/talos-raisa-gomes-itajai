/* Página de links · DADOS PUBLICADOS (Raisa Gomes)
   Tudo o que aparece na página sai daqui. O painel edita uma cópia destes dados; publicar gera de novo o HTML.
   - Os blocos do meio aparecem na ordem da lista "blocos". Um bloco com visivel em false some da página, mas o
     texto dele continua neste arquivo: o que não pode ir ao ar sai daqui, não se esconde.
   - Nos títulos, a palavra entre asteriscos sai em itálico: "Onde eu *atuo.*".
   - Imagens: caminho relativo à página, com largura e altura reais.
   - Blocos disponíveis: frentes, sobre, cursos, videos, escritorio, servicos, agenda e redes.
   - Só o que é público e conferido: bio do Instagram e do Linktree, ficha do Google e posts de 2026.
   - Biomedicina (Res. CFBM 330/2020, art. 9 e 11): nome e CRBM, sem valores nem condição comercial, sem marca de
     produto e sem imagem de quem foi atendida. */
window.LK_DADOS = {
  versao: 1,
  chaves: { modo: 'l04-modo', vinheta: 'l04-vinheta', rascunho: 'l04-rascunho', entrou: 'l04-painel' },
  conselho: {"sigla":"CRBM","simbolo":"i","aviso":"Publicidade da biomedicina (CFBM): sem promessa de resultado, sem valores nem condições comerciais, sem marca de produto e sem foto de quem foi atendida; o CRBM sempre.","rotuloRegistro":"Registro no CRBM","dicaRegistro":"Obrigatório na publicidade do biomédico: o nome e o número do CRBM.","nomeCartao":"Cartão do consultório"},
  meta: { descricao: 'Raisa Gomes, biomédica esteta em Itajaí e Timbó (SC): harmonização e estética facial e corporal, agendamento pelo WhatsApp e redes.' },
  perfil: {
    nome: 'Raisa Gomes',
    profissao: 'Biomédica esteta',
    linha: 'Biomédica esteta · Harmonização facial',
    local: 'Itajaí · Timbó · SC',
    registro: 'CRBM 012706',
    retrato: { src: 'assets/retrato.webp', largura: 1008, altura: 1212, enquadramento: 'meio-corpo', alt: 'Raisa Gomes sorrindo, de jaleco branco sobre blusa magenta, com uma seringa e um frasco nas mãos.' }
  },
  principal: {
    visivel: true,
    texto: 'Agendar pelo WhatsApp',
    numero: '5547988487416',
    mensagem: 'Olá, Raisa! Vim pela sua página e gostaria de agendar um horário.'
  },
  blocos: [
    {
      id: 'atendimentos', tipo: 'servicos', visivel: true, indice: 'Atendimentos',
      etiqueta: 'Atendimentos', titulo: 'Rosto e *corpo.*',
      mensagem: 'Olá, Raisa! Vim pela sua página e quero saber sobre {servico}.',
      acao: 'Perguntar pelo WhatsApp',
      itens: [
        { nome: 'Harmonização facial', texto: '' },
        { nome: 'Toxina botulínica', texto: '' },
        { nome: 'Preenchimento labial', texto: '' },
        { nome: 'Microagulhamento', texto: '' },
        { nome: 'Estética facial', texto: '' },
        { nome: 'Estética corporal', texto: '' }
      ]
    },
    {
      // reel dela, com a capa pública do próprio reel (recortada em 4:5 numa cópia), conferido QUADRO A QUADRO (folha de
      // 24 quadros do vídeo inteiro): só ela, sem pessoa atendida, sem foto de resultado e sem preço (Res. CFBM 330/2020, art. 11)
      id: 'videos', tipo: 'videos', visivel: true, indice: 'Vídeos',
      etiqueta: 'No Instagram', titulo: 'Minha *história.*',
      itens: [
        { titulo: 'Eu comecei do zero, por isso, sempre agradeço a Deus por cada conquista.', origem: 'Instagram · Reel', link: 'https://www.instagram.com/reel/DggRIF3ir6o/', mini: { src: 'assets/reel-comecei.webp', largura: 360, altura: 450 } }
      ]
    },
    {
      // as frases são dela, publicadas no Instagram (20/11/2026 e 26/08/2026), só sem os emojis; sem promessa e sem
      // relato de quem foi atendida
      id: 'sobre', tipo: 'sobre', visivel: true, indice: 'Sobre',
      etiqueta: 'Sobre mim', titulo: 'Cuidar de *pessoas.*',
      abertura: 'Ser biomédica é poder cuidar de pessoas, valorizar a beleza de cada uma e fazer parte de momentos tão especiais.',
      paragrafos: ['Foram mais de 16 anos cuidando de pessoas até perceber que esse cuidado poderia ganhar uma nova forma. A estética chegou, os sonhos cresceram e um novo capítulo começou.'],
      destaque: 'Hoje, sigo fazendo o que sempre fez sentido pra mim: cuidar de pessoas. Só que de um jeito diferente.',
      atendimento: 'Atendo em Itajaí e Timbó (SC).'
    },
    {
      id: 'onde', tipo: 'agenda', visivel: true, indice: 'Onde',
      etiqueta: 'Onde', titulo: 'Onde eu *atendo.*',
      itens: [
        { rotulo: 'Itajaí · SC', valor: 'R. Dr. Nereu Ramos, 197' },
        { rotulo: 'Timbó · SC', valor: 'Endereço pelo WhatsApp' }
      ],
      endereco: 'Raisa Gomes · Harmonização & Estética Facial Avançada · R. Dr. Nereu Ramos, 197, Centro, Itajaí (SC)',
      botao: 'Marcar horário', link: '',
      mensagem: 'Olá, Raisa! Vim pela sua página e gostaria de agendar um horário.',
      mapa: 'https://www.google.com/maps/search/?api=1&query=Raisa%20Gomes%20Harmoniza%C3%A7%C3%A3o%20Est%C3%A9tica%20Facial%20Avan%C3%A7ada%20Itaja%C3%AD',
      textoMapa: 'Como chegar em Itajaí'
    },
    {
      id: 'redes', tipo: 'redes', visivel: true,
      etiqueta: 'Redes', titulo: 'Onde me *acompanhar.*',
      itens: [
        { rede: 'Instagram', endereco: '@dra.raisagomesbiomedica', seguidores: '', link: 'https://www.instagram.com/dra.raisagomesbiomedica/' },
        { rede: 'TikTok', endereco: '@raisa.gomes2', seguidores: '', link: 'https://www.tiktok.com/@raisa.gomes2' }
      ]
    }
  ],
  chamada: {
    visivel: true,
    titulo: 'Fale *comigo.*',
    botao: 'Enviar mensagem'
  },
  rodape: { nota: 'Página de apresentação. Só vira oficial com a aprovação da Raisa.' }
};
