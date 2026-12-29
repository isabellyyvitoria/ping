// Simulador de diagnóstico de rede — comportamento da página
(function(){
  "use strict";

  var ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/></svg>',
    device: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.9 5.7 3.9 9S14.5 18.4 12 21c-2.5-2.6-3.9-5.7-3.9-9S9.5 5.6 12 3Z"/></svg>',
    gauge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a8 8 0 1 1 16 0"/><path d="M12 14l4.5-4.5"/><path d="M3 18h18"/></svg>',
    wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 9a15 15 0 0 1 19 0M5.5 12.5a10 10 0 0 1 13 0M8.6 16a5 5 0 0 1 6.8 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/></svg>',
    wifioff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 3 18 18"/><path d="M8.6 16a5 5 0 0 1 4.4-1.2M5.5 12.5a10 10 0 0 1 3.2-2M12.9 8.1A15 15 0 0 1 21.5 9"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/></svg>',
    router: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="14" width="18" height="6.5" rx="2"/><path d="M7 14V6M17 14V6"/><circle cx="7" cy="17.2" r="1" fill="currentColor"/><circle cx="11" cy="17.2" r="1" fill="currentColor"/></svg>',
    plug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2.5V8M15 2.5V8"/><path d="M6 8h12v3a6 6 0 0 1-12 0Z"/><path d="M12 17v4.5"/></svg>',
    light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m4.5 12.5 5 5 10-11"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg>',
    question: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.2A2.6 2.6 0 1 1 12 12.4V14"/><circle cx="12" cy="17.2" r="1" fill="currentColor"/></svg>',
    cable: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7V3M15 7V3"/><rect x="6" y="7" width="12" height="6" rx="1.5"/><path d="M12 13v3a4 4 0 0 0 4 4h5"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5Z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5a3.5 3.5 0 0 1 0 6.6M17.5 14.2a6.5 6.5 0 0 1 4 5.8"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 5.8v5.4c0 4.6 3 7.9 7 9.8 4-1.9 7-5.2 7-9.8V5.8Z"/><path d="m9 11.8 2.2 2.2L15.4 9.8"/></svg>'
  };

  /* Layers for the map: 0 aparelho, 1 wifi/roteador, 2 provedor, 3 dns/internet, 4 site */
  var LAYERS = [
    {name:"Seu aparelho", sub:"celular, computador, TV", icon:"device"},
    {name:"Wi-Fi e roteador", sub:"sua rede local", icon:"router"},
    {name:"Provedor", sub:"fibra, modem, rua", icon:"cable"},
    {name:"Internet e DNS", sub:"o caminho e a “agenda”", icon:"book"},
    {name:"Site ou aplicativo", sub:"o destino final", icon:"globe"}
  ];

  var NODES = {
    start: {
      type:"question", tag:"Comece pelo sintoma", layer:null, branch:"",
      q:"O que está acontecendo aí?",
      help:"Escolha o sintoma mais parecido com o seu.",
      options:[
        {icon:"home", label:"Nenhum aparelho tem internet", sub:"Celular, computador, TV… caiu tudo de uma vez", next:"all_lights"},
        {icon:"device", label:"Só um aparelho está sem internet", sub:"Os outros funcionam, esse um não", next:"one_sees"},
        {icon:"globe", label:"Um site ou app específico não abre", sub:"O resto da internet funciona", next:"site_others"},
        {icon:"gauge", label:"Está tudo muito lento", sub:"Abre, mas demora, trava ou cai no meio", next:"slow_scope"}
      ]
    },

    /* ---- Branch: nenhum aparelho ---- */
    all_lights: {
      type:"question", tag:"Caiu tudo", layer:1, branch:"Caiu tudo",
      q:"Olha as luzinhas do modem/roteador. Como elas estão?",
      help:"As luzes são o primeiro exame. Cada operadora usa nomes um pouco diferentes (Internet, PON, LOS, Online), mas o padrão se repete.",
      options:[
        {icon:"light", label:"Luz de internet/LOS vermelha ou piscando sem parar", sub:"Ou a luz PON não firma acesa", next:"r_provedor_fibra"},
        {icon:"plug", label:"Todas as luzes apagadas", sub:"O equipamento parece morto", next:"all_power"},
        {icon:"wifioff", label:"Luzes acesas, mas o Wi-Fi nem aparece", sub:"A rede sumiu da lista dos aparelhos", next:"all_nowifi"},
        {icon:"wifi", label:"Luzes normais e o Wi-Fi aparece", sub:"Conecta, mas diz “sem internet”", next:"all_restart"}
      ]
    },
    all_power: {
      type:"action", tag:"Caiu tudo", layer:1, branch:"Caiu tudo",
      q:"Primeiro, confirme a energia",
      help:"Sem energia, nenhum diagnóstico de rede faz sentido. Faça nesta ordem:",
      steps:["Confira se a tomada tem energia ligando outra coisa nela (um carregador, por exemplo).","Veja se o cabo da fonte está firme atrás do modem/roteador e se o botão liga/desliga não foi apertado sem querer.","Se usa filtro de linha ou estabilizador, teste ligar direto na tomada."],
      options:[
        {icon:"check", label:"Acendeu e a internet voltou", next:"r_resolvido_energia"},
        {icon:"light", label:"Acendeu, mas continua sem internet", next:"all_lights"},
        {icon:"x", label:"Continua tudo apagado", next:"r_fonte_morta"}
      ]
    },
    all_nowifi: {
      type:"action", tag:"Caiu tudo", layer:1, branch:"Caiu tudo",
      q:"O roteador está ligado, mas não anuncia o Wi-Fi",
      help:"Isso costuma ser roteador travado ou Wi-Fi desligado por botão. Tente o reinício limpo:",
      steps:["Tire o roteador da tomada e espere 30 segundos de verdade.","Ligue de novo e aguarde de 2 a 3 minutos — ele demora para anunciar a rede.","Se o equipamento tem botão “Wi-Fi/WLAN”, veja se não foi apertado por engano."],
      options:[
        {icon:"check", label:"O Wi-Fi voltou e tem internet", next:"r_resolvido_reinicio"},
        {icon:"wifi", label:"O Wi-Fi voltou, mas sem internet", next:"all_restart"},
        {icon:"x", label:"O Wi-Fi continua sumido", next:"r_roteador_travado"}
      ]
    },
    all_restart: {
      type:"question", tag:"Caiu tudo", layer:1, branch:"Caiu tudo",
      q:"Você já reiniciou tirando da tomada por 30 segundos?",
      help:"Reiniciar pelo botão ou só desligar e ligar rápido nem sempre limpa a sessão travada com o provedor. O jeito que funciona é fora da tomada, contando até 30.",
      options:[
        {icon:"x", label:"Ainda não reiniciei assim", next:"all_restart_do"},
        {icon:"check", label:"Já reiniciei e continua sem internet", next:"all_cable_test"}
      ]
    },
    all_restart_do: {
      type:"action", tag:"Caiu tudo", layer:1, branch:"Caiu tudo",
      q:"Faça o reinício completo agora",
      help:"Na ordem certa, para o modem conversar com o provedor antes do roteador pedir internet:",
      steps:["Tire modem e roteador da tomada (se forem dois aparelhos).","Espere 30 segundos.","Ligue primeiro o modem e aguarde as luzes firmarem (1 a 2 minutos).","Só depois ligue o roteador e espere mais 2 minutos.","Teste num aparelho qualquer."],
      options:[
        {icon:"check", label:"Voltou!", next:"r_resolvido_reinicio"},
        {icon:"x", label:"Continua sem internet em tudo", next:"all_cable_test"}
      ]
    },
    all_cable_test: {
      type:"question", tag:"Caiu tudo", layer:2, branch:"Caiu tudo",
      q:"Um computador ligado por cabo direto no modem/roteador navega?",
      help:"Esse teste separa Wi-Fi de provedor. Se por cabo também não navega, o problema saiu da sua rede local. Se não tiver cabo ou computador, escolha a última opção.",
      options:[
        {icon:"check", label:"Por cabo navega normal", sub:"Só o Wi-Fi está sem internet", next:"r_wifi_local"},
        {icon:"x", label:"Por cabo também não navega", next:"r_provedor_sessao"},
        {icon:"question", label:"Não tenho como testar com cabo", next:"r_provedor_sessao"}
      ]
    },

    /* ---- Branch: só um aparelho ---- */
    one_sees: {
      type:"question", tag:"Só um aparelho", layer:0, branch:"Só um aparelho",
      q:"Esse aparelho enxerga a sua rede Wi-Fi (ou o cabo está conectado)?",
      help:"Se os outros aparelhos navegam, provedor e roteador estão vivos. O problema mora neste aparelho ou na ligação dele com a rede.",
      options:[
        {icon:"wifioff", label:"Não enxerga a rede / cabo não reconhece", next:"one_notsee"},
        {icon:"wifi", label:"Conecta, mas diz “sem internet”", next:"one_ip"},
        {icon:"globe", label:"Conecta e alguns apps funcionam, outros não", next:"one_apps"}
      ]
    },
    one_notsee: {
      type:"action", tag:"Só um aparelho", layer:0, branch:"Só um aparelho",
      q:"Ele nem enxerga a rede: comece pelo básico dele",
      help:"Antes de qualquer configuração, elimine o simples:",
      steps:["Ative e desative o modo avião por 10 segundos (celular) ou desligue e ligue o Wi-Fi.","Reinicie o aparelho — placa de rede também trava.","Chegue perto do roteador e veja se a rede aparece. Se aparecer só de perto, é sinal fraco naquele cômodo.","Se for cabo: troque a porta do roteador e confira se o cabo clica ao encaixar."],
      options:[
        {icon:"check", label:"Enxergou e conectou com internet", next:"r_resolvido_aparelho"},
        {icon:"wifi", label:"Enxergou, conectou, mas sem internet", next:"one_ip"},
        {icon:"x", label:"Continua sem enxergar a rede", next:"r_placa_rede"}
      ]
    },
    one_ip: {
      type:"question", tag:"Só um aparelho", layer:0, branch:"Só um aparelho",
      q:"Qual é o endereço IP que esse aparelho pegou?",
      help:"No Windows: abra o Prompt de Comando e digite <code>ipconfig</code>. No celular: Configurações → Wi-Fi → toque na sua rede. Procure o campo “Endereço IP”.",
      options:[
        {icon:"device", label:"Começa com 169.254", sub:"Exemplo: 169.254.23.7", next:"r_dhcp"},
        {icon:"check", label:"Começa com 192.168 (ou 10.0)", sub:"Parece um endereço normal da rede", next:"one_ping_gateway"},
        {icon:"question", label:"Não consegui verificar", next:"one_forget"}
      ]
    },
    one_ping_gateway: {
      type:"question", tag:"Só um aparelho", layer:1, branch:"Só um aparelho",
      q:"Ele alcança o roteador? Teste o ping para o gateway",
      help:"O gateway é o endereço do roteador, geralmente <code>192.168.0.1</code> ou <code>192.168.1.1</code> (aparece no <code>ipconfig</code>). No Prompt de Comando: <code>ping 192.168.0.1</code>, trocando pelo seu gateway.",
      options:[
        {icon:"check", label:"O roteador responde, mas não navega", next:"r_dns_aparelho"},
        {icon:"x", label:"O roteador não responde", next:"one_forget"},
        {icon:"question", label:"Não consegui testar", next:"one_forget"}
      ]
    },
    one_forget: {
      type:"action", tag:"Só um aparelho", layer:0, branch:"Só um aparelho",
      q:"Esqueça a rede e conecte do zero",
      help:"Senha trocada, configuração velha e perfil corrompido causam exatamente esse sintoma. Recriar a conexão resolve a maioria:",
      steps:["No aparelho, abra o Wi-Fi, toque na sua rede e escolha “Esquecer rede”.","Conecte de novo digitando a senha com calma.","Se for computador por cabo: desative e reative o adaptador de rede, ou reinicie o computador."],
      options:[
        {icon:"check", label:"Conectou e navegou", next:"r_resolvido_aparelho"},
        {icon:"x", label:"Continua sem internet só nele", next:"r_aparelho_persistente"}
      ]
    },
    one_apps: {
      type:"question", tag:"Só um aparelho", layer:0, branch:"Só um aparelho",
      q:"O que funciona e o que não funciona nele?",
      help:"Esse detalhe separa DNS, VPN/antivírus e problema do próprio aplicativo.",
      options:[
        {icon:"book", label:"WhatsApp funciona, mas sites não abrem", sub:"Ou abre por número e não pelo nome", next:"r_dns_aparelho"},
        {icon:"shield", label:"Parou depois de instalar VPN, antivírus ou atualização", next:"r_vpn_antivirus"},
        {icon:"globe", label:"Só um aplicativo específico não funciona", next:"site_others"}
      ]
    },

    /* ---- Branch: site específico ---- */
    site_others: {
      type:"question", tag:"Um site só", layer:4, branch:"Um site só",
      q:"Outros sites e aplicativos abrem normalmente?",
      help:"Se nada abre, não é “um site” — é a conexão. Se só esse destino falha, a investigação muda de camada.",
      options:[
        {icon:"check", label:"Sim, só esse site/app não abre", next:"site_outside"},
        {icon:"x", label:"Não, nada está abrindo", next:"all_lights"}
      ]
    },
    site_outside: {
      type:"question", tag:"Um site só", layer:4, branch:"Um site só",
      q:"Esse site abre fora da sua rede?",
      help:"Desligue o Wi-Fi do celular e tente no 4G/5G, ou peça para alguém de outra casa testar. Esse é o teste que absolve ou condena a sua rede.",
      options:[
        {icon:"x", label:"Não abre em lugar nenhum", sub:"Nem no 4G/5G, nem para outra pessoa", next:"r_site_fora"},
        {icon:"check", label:"Abre no 4G/5G, mas não no meu Wi-Fi", next:"site_error"},
        {icon:"question", label:"Não tenho como testar fora", next:"site_error"}
      ]
    },
    site_error: {
      type:"question", tag:"Um site só", layer:3, branch:"Um site só",
      q:"Qual erro aparece quando você tenta abrir?",
      help:"A mensagem de erro é a pista mais honesta que o navegador dá. Escolha a mais parecida.",
      options:[
        {icon:"book", label:"“Não foi possível encontrar o endereço” / DNS", sub:"Ex.: DNS_PROBE_FINISHED_NXDOMAIN", next:"r_dns_site"},
        {icon:"shield", label:"Erro de certificado / conexão não é particular", sub:"Aviso de segurança do navegador", next:"r_certificado"},
        {icon:"globe", label:"Erro 404, 500, 502 ou página em branco", sub:"O site responde, mas entrega erro", next:"r_erro_servidor"},
        {icon:"clock", label:"Fica carregando até dar tempo esgotado", sub:"Sem mensagem clara", next:"r_timeout_site"}
      ]
    },

    /* ---- Branch: lento ---- */
    slow_scope: {
      type:"question", tag:"Lentidão", layer:1, branch:"Lentidão",
      q:"A lentidão acontece onde?",
      help:"Lentidão tem endereço: ou é o sinal até o aparelho, ou é a rede inteira disputando, ou é o provedor entregando menos.",
      options:[
        {icon:"wifi", label:"Só longe do roteador", sub:"Perto dele, funciona bem", next:"r_sinal_fraco"},
        {icon:"device", label:"Só em um aparelho", sub:"Os outros estão normais", next:"slow_one"},
        {icon:"home", label:"Em tudo, mesmo perto do roteador", next:"slow_busy"}
      ]
    },
    slow_one: {
      type:"action", tag:"Lentidão", layer:0, branch:"Lentidão",
      q:"Um aparelho lento sozinho costuma estar ocupado",
      help:"Atualização baixando, backup de fotos, nuvem sincronizando e dezenas de abas consomem a banda dele — e às vezes a da casa.",
      steps:["Veja se há atualização de sistema/app baixando e pause por alguns minutos.","Feche backup/sincronização em andamento (fotos, Drive, etc.) e teste de novo.","Reinicie o aparelho e teste perto do roteador.","Se for computador antigo, confira se o disco não está em 100% no Gerenciador de Tarefas."],
      options:[
        {icon:"check", label:"Melhorou depois de pausar/reiniciar", next:"r_resolvido_lento"},
        {icon:"x", label:"Continua lento só nele", next:"r_aparelho_lento"}
      ]
    },
    slow_busy: {
      type:"question", tag:"Lentidão", layer:1, branch:"Lentidão",
      q:"Tem alguém (ou algo) consumindo muito a rede agora?",
      help:"Download de jogo, backup, streaming em 4K em várias TVs e câmera enviando vídeo disputam o mesmo cano — principalmente o upload, que costuma ser bem menor que o download.",
      options:[
        {icon:"users", label:"Sim, tem download/backup/streaming pesado", next:"r_saturacao"},
        {icon:"x", label:"Não, e mesmo de madrugada fica lento", next:"slow_speedtest"},
        {icon:"question", label:"Não sei dizer", next:"slow_speedtest"}
      ]
    },
    slow_speedtest: {
      type:"question", tag:"Lentidão", layer:2, branch:"Lentidão",
      q:"Num teste de velocidade por cabo (ou bem perto do roteador), o resultado chega perto do plano contratado?",
      help:"Teste em um site de medição confiável, sem downloads rodando. Compare com o plano: por exemplo, plano de 300 mega deveria entregar algo próximo disso por cabo.",
      options:[
        {icon:"gauge", label:"Muito abaixo do plano, mesmo por cabo", next:"r_provedor_lento"},
        {icon:"check", label:"A velocidade está normal no teste", sub:"Mas no uso continua travando", next:"r_latencia"},
        {icon:"question", label:"Não consigo testar por cabo", next:"r_latencia"}
      ]
    },

    /* ================= RESULTADOS ================= */
    r_provedor_fibra: {
      type:"result", tone:"bad", badge:"Diagnóstico provável · Provedor / fibra", layer:2,
      title:"O sinal do provedor não está chegando direito",
      why:"Luz vermelha de LOS/Internet ou PON que não firma significa que o modem não está “conversando” com a rede do provedor. Isso é rompimento de fibra, problema na rua, no poste ou na central — nada que você resolva mexendo no Wi-Fi.",
      steps:["Confira se o cabinho de fibra atrás do modem não foi dobrado, pisado ou solto. Não desconecte nem olhe dentro do conector.","Reinicie o modem uma vez, tirando da tomada por 30 segundos, só para eliminar travamento.","Se a luz continuar vermelha, ligue para o provedor e diga exatamente: “a luz LOS está vermelha”. Isso pula metade do roteiro do atendente.","Pergunte se há manutenção ou rompimento na sua região e peça o protocolo."],
      test:{cmd:"ping 8.8.8.8", expect:"Deve falhar por completo: sem sinal do provedor, nenhum teste interno passa. Guarde o resultado para mostrar ao suporte, se pedirem."},
      escalate:"<strong>Quando chamar:</strong> agora. Esse é o caso clássico de visita técnica ou reparo na rede externa. Não aperte o botão RESET: ele não conserta fibra e apaga suas configurações."
    },
    r_resolvido_energia: {
      type:"result", tone:"ok", badge:"Resolvido · Energia", layer:1,
      title:"Era energia, não internet",
      why:"O equipamento estava sem alimentação ou com mau contato. Acontece muito com filtro de linha velho, fonte frouxa e botão liga/desliga apertado na limpeza.",
      steps:["Se o problema voltar, troque o filtro de linha ou ligue direto na tomada para testar.","Deixe o modem/roteador em local ventilado, sem pano ou objeto por cima.","Anote o que resolveu: da próxima vez, você economiza meia hora."],
      test:{cmd:"ping 8.8.8.8", expect:"Respostas rápidas e constantes confirmam que a conexão voltou de verdade, e não só o Wi-Fi."},
      escalate:"<strong>Fique de olho:</strong> se ele desligar sozinho de novo, a fonte pode estar morrendo. Aí sim vale chamar o provedor para trocar o equipamento."
    },
    r_fonte_morta: {
      type:"result", tone:"bad", badge:"Diagnóstico provável · Equipamento", layer:1,
      title:"O modem/roteador não liga: fonte ou equipamento queimado",
      why:"Tomada com energia confirmada e nenhuma luz acendendo apontam para a fonte de alimentação ou para o próprio equipamento. Queda de energia e raio são causas frequentes.",
      steps:["Teste outra tomada, sem filtro de linha no meio.","Confira se a fonte é a original do equipamento — fonte errada pode não ligar ou queimar.","Não abra o equipamento. Se ele é do provedor, a troca é responsabilidade dele."],
      test:{cmd:"—", expect:"Sem energia não há teste de rede. O “teste” aqui é a tomada funcionando com outro aparelho e o modem apagado."},
      escalate:"<strong>Quando chamar:</strong> agora, pedindo troca do equipamento. Diga que a tomada foi testada e o aparelho não acende nenhuma luz."
    },
    r_resolvido_reinicio: {
      type:"result", tone:"ok", badge:"Resolvido · Reinício limpo", layer:1,
      title:"O roteador/modem estava travado — e o reinício resolveu",
      why:"Equipamento doméstico acumula sessão travada, memória cheia e negociação ruim com o provedor. Tirar da tomada por 30 segundos força ele a renegociar tudo do zero, na ordem certa.",
      steps:["Se isso virar rotina (toda semana), anote os dias e horários: vira prova para pedir troca do equipamento.","Deixe o roteador em local alto, central e ventilado — calor também trava.","Não aperte RESET por impulso: reiniciar e resetar são coisas bem diferentes."],
      test:{cmd:"ping 8.8.8.8", expect:"Respostas constantes, sem “tempo esgotado”, mostram que a sessão com o provedor firmou."},
      escalate:"<strong>Fique de olho:</strong> travamento repetido em equipamento do provedor é motivo legítimo para pedir substituição."
    },
    r_roteador_travado: {
      type:"result", tone:"warn", badge:"Diagnóstico provável · Roteador", layer:1,
      title:"O roteador liga, mas não anuncia o Wi-Fi",
      why:"Depois do reinício limpo, se a rede continua sumida, as hipóteses são: Wi-Fi desligado por configuração/botão, firmware travado ou defeito no rádio do equipamento.",
      steps:["Procure um botão físico “Wi-Fi/WLAN” e aperte uma vez, aguardando 1 minuto.","Se tiver computador com cabo, ligue direto no roteador e tente abrir a página dele (geralmente 192.168.0.1 ou 192.168.1.1) para ver se o Wi-Fi está desativado.","Só considere o RESET de fábrica se você souber reconfigurar nome, senha e os dados do provedor — ou com o suporte na linha."],
      test:{cmd:"ipconfig", expect:"Por cabo, o gateway deve aparecer (ex.: 192.168.0.1). Se nem por cabo ele entrega endereço, o roteador está realmente travado/defeituoso."},
      escalate:"<strong>Quando chamar:</strong> se o equipamento é do provedor, peça troca. Se é seu e tem anos de uso, pode ser hora de aposentar."
    },
    r_wifi_local: {
      type:"result", tone:"warn", badge:"Diagnóstico provável · Wi-Fi local", layer:1,
      title:"A internet chega; o problema é o seu Wi-Fi",
      why:"Por cabo navega, pelo Wi-Fi não: o provedor está entregando. A falha está entre o roteador e os aparelhos — interferência, canal congestionado, roteador mal posicionado ou rádio travado.",
      steps:["Reinicie o roteador (30 segundos fora da tomada) e teste perto dele.","Tire o roteador de dentro de móvel fechado, de trás da TV e de perto de micro-ondas/espelhos.","Se a rede tem 2.4 GHz e 5 GHz separadas, teste as duas: 5 GHz é mais rápida de perto; 2.4 GHz atravessa parede melhor.","Em prédio com muitos vizinhos, trocar o canal do Wi-Fi nas configurações do roteador costuma ajudar."],
      test:{cmd:"ping 192.168.0.1", expect:"Troque pelo IP do seu roteador. Perto dele, o tempo deve ser baixo e constante. Perda de pacotes ou tempo pulando para centenas de ms confirma problema de sinal/interferência."},
      escalate:"<strong>Quando chamar:</strong> se mesmo colado no roteador o Wi-Fi cai, e o equipamento é do provedor, peça avaliação/troca."
    },
    r_provedor_sessao: {
      type:"result", tone:"bad", badge:"Diagnóstico provável · Provedor", layer:2,
      title:"Sua rede local está de pé; quem não entrega é o provedor",
      why:"Luzes normais, Wi-Fi aparecendo, reinício feito e mesmo assim ninguém navega — inclusive por cabo. Isso aponta para sessão/autenticação caída, problema na rede do provedor ou manutenção na região.",
      steps:["Faça um último reinício completo: modem primeiro, roteador depois, com 30 segundos fora da tomada.","Confira se há aviso de manutenção no app/site do provedor.","Ligue para o suporte já dizendo o que você testou: luzes, reinício e cabo. Isso encurta muito o atendimento.","Peça protocolo e prazo. Se cair de novo no mesmo horário, anote: padrão de horário ajuda o técnico."],
      test:{cmd:"tracert 8.8.8.8", expect:"Se ele passa do roteador e morre logo depois, a falha está fora da sua casa. Se morre já no primeiro salto, volte um passo: é o roteador."},
      escalate:"<strong>Quando chamar:</strong> agora. Você já fez a parte que cabia à sua rede; o resto é infraestrutura do provedor."
    },
    r_resolvido_aparelho: {
      type:"result", tone:"ok", badge:"Resolvido · Aparelho", layer:0,
      title:"Era o aparelho, não a internet",
      why:"Os outros navegavam o tempo todo — o provedor nunca foi o problema. Placa de rede travada, perfil de Wi-Fi corrompido ou configuração velha explicam o sintoma.",
      steps:["Se voltar a acontecer só nesse aparelho, atualize o sistema e os drivers de rede.","Evite “otimizadores” e VPNs desconhecidas: eles mexem justamente na rede.","Guarde a senha do Wi-Fi em local seguro para reconectar sem sofrimento."],
      test:{cmd:"ping 8.8.8.8", expect:"Respostas constantes nesse aparelho fecham o diagnóstico: caminho inteiro funcionando."},
      escalate:"<strong>Fique de olho:</strong> se o mesmo aparelho repetir o problema toda semana, pode ser defeito de hardware começando."
    },
    r_placa_rede: {
      type:"result", tone:"warn", badge:"Diagnóstico provável · Aparelho", layer:0,
      title:"Esse aparelho não enxerga rede nenhuma: suspeite dele",
      why:"Perto do roteador, após reiniciar e com os outros aparelhos normais, não enxergar a rede aponta para Wi-Fi desligado no sistema, driver quebrado ou defeito na placa/antena do aparelho.",
      steps:["Confira se não há tecla/botão físico de Wi-Fi desligado (notebooks têm muito isso: Fn + tecla de avião).","Atualize ou reinstale o driver da placa de rede.","Teste esse aparelho em outra rede conhecida (casa de alguém, por exemplo). Se não enxergar lá também, é hardware."],
      test:{cmd:"ipconfig", expect:"Se o adaptador Wi-Fi nem aparece na lista, o sistema não está enxergando a placa — reforça driver ou defeito físico."},
      escalate:"<strong>Quando chamar:</strong> assistência do aparelho, não o provedor. Sua rede já provou que funciona nos outros."
    },
    r_dhcp: {
      type:"result", tone:"warn", badge:"Diagnóstico provável · DHCP", layer:1,
      title:"O aparelho não recebeu endereço do roteador (DHCP)",
      why:"IP começando com 169.254 é o endereço que o próprio aparelho inventa quando ninguém responde ao pedido dele. Ou seja: ele gritou “me dá um endereço?” e o roteador — que faz esse papel pelo DHCP — não respondeu.",
      steps:["Reinicie o roteador (30 segundos fora da tomada) e depois o aparelho.","Esqueça a rede no aparelho e conecte de novo, digitando a senha.","No Windows, no Prompt de Comando como administrador: <code>ipconfig /release</code> e depois <code>ipconfig /renew</code>.","Se vários aparelhos pegarem 169.254, o DHCP do roteador travou ou a faixa de endereços acabou."],
      test:{cmd:"ipconfig", expect:"Depois do conserto, o IP deve começar com 192.168 (ou 10.0) e o gateway deve aparecer preenchido."},
      escalate:"<strong>Quando chamar:</strong> se o DHCP cai toda semana, o roteador pode estar no limite. Equipamento do provedor: peça troca mostrando o IP 169.254."
    },
    r_dns_aparelho: {
      type:"result", tone:"warn", badge:"Diagnóstico provável · DNS", layer:3,
      title:"Tem internet, falta a “agenda”: problema de DNS",
      why:"O aparelho alcança o roteador e até conversa por número, mas não resolve nomes de site. É a assinatura do DNS: a conexão existe, a tradução de nome para endereço é que falha.",
      steps:["Reinicie o aparelho e teste de novo — às vezes é cache velho.","Troque o DNS do aparelho ou do roteador para 8.8.8.8 (Google) ou 1.1.1.1 (Cloudflare).","No Windows: <code>ipconfig /flushdns</code> limpa o cache de nomes.","Se só esse aparelho falha, o DNS configurado nele pode estar errado ou apontando para um servidor morto."],
      test:{cmd:"nslookup google.com", expect:"Deve devolver endereços IP. Erro ou tempo esgotado aqui, com ping 8.8.8.8 funcionando, confirma o DNS como culpado."},
      escalate:"<strong>Quando chamar:</strong> se o DNS do provedor falha para a casa inteira com frequência, registre horários e cobre o suporte — ou mantenha um DNS público configurado."
    },
    r_aparelho_persistente: {
      type:"result", tone:"warn", badge:"Diagnóstico provável · Aparelho", layer:0,
      title:"Só esse aparelho, mesmo reconectando do zero",
      why:"Com os outros navegando e a reconexão limpa feita, sobram causas dentro do aparelho: VPN/antivírus interceptando a rede, driver defeituoso, data/hora errada ou hardware falhando.",
      steps:["Desative VPN e antivírus por alguns minutos e teste (reative depois).","Confira se data e hora estão automáticas — relógio errado quebra sites seguros.","Atualize sistema e driver de rede.","Teste o aparelho em outra rede: se falhar lá também, é ele; se funcionar, volte ao roteador (limite de aparelhos, bloqueio por MAC, controle dos pais)."],
      test:{cmd:"ping 8.8.8.8", expect:"Se responde por número mas não navega por nome, volte ao diagnóstico de DNS. Se nem por número, o bloqueio está no aparelho."},
      escalate:"<strong>Quando chamar:</strong> assistência do aparelho ou quem configurou a rede, se houver bloqueio no roteador."
    },
    r_vpn_antivirus: {
      type:"result", tone:"warn", badge:"Diagnóstico provável · VPN / antivírus", layer:0,
      title:"A VPN ou o antivírus entrou no caminho",
      why:"VPN e antivírus com “proteção de rede” ficam entre o aparelho e a internet. Quando travam ou atualizam mal, o sintoma é exatamente esse: conecta, mas nada navega direito.",
      steps:["Desconecte a VPN por completo (não só feche a janela) e teste.","Pause a proteção de rede/firewall do antivírus por alguns minutos e teste.","Se resolver, atualize ou reinstale o programa culpado — não fique sem proteção de forma permanente."],
      test:{cmd:"ping 8.8.8.8", expect:"Com a VPN desligada, deve responder. Ligou a VPN e quebrou de novo? Você achou o culpado."},
      escalate:"<strong>Fique de olho:</strong> VPN gratuita desconhecida pode ser o problema e ainda coletar seus dados. Prefira serviços confiáveis."
    },
    r_site_fora: {
      type:"result", tone:"info", badge:"Diagnóstico provável · O site", layer:4,
      title:"Quem caiu foi o site, não a sua internet",
      why:"Se não abre nem no 4G/5G nem para outra pessoa, a sua rede está absolvida. O servidor do site/app está fora do ar, em manutenção ou sobrecarregado.",
      steps:["Não reinicie seu roteador por causa disso — não vai mudar nada.","Espere alguns minutos e tente de novo; quedas de site costumam ser curtas.","Se for um serviço importante (banco, trabalho), procure o canal oficial dele para aviso de instabilidade.","Cuidado com sites falsos que aparecem em busca durante a queda de um serviço famoso."],
      test:{cmd:"ping google.com", expect:"Se outros sites respondem normalmente, sua conexão está provada. O problema é o destino."},
      escalate:"<strong>Quando chamar:</strong> ninguém da sua rede. Só resta aguardar o serviço voltar."
    },
    r_dns_site: {
      type:"result", tone:"warn", badge:"Diagnóstico provável · DNS", layer:3,
      title:"O nome do site não está virando endereço",
      why:"Erro de DNS com o site abrindo no 4G/5G indica que o servidor DNS da sua rede não resolve aquele nome — cache velho, DNS do provedor falhando ou o site trocou de endereço e sua rede ainda não atualizou.",
      steps:["Teste trocar o DNS para 8.8.8.8 ou 1.1.1.1 no aparelho ou no roteador.","No Windows: <code>ipconfig /flushdns</code> e tente de novo.","Reinicie o roteador se a casa inteira tiver o mesmo erro.","Confira se digitou o endereço certo — um nome errado gera o mesmo erro."],
      test:{cmd:"nslookup nome-do-site.com", expect:"Troque pelo site real. Se com DNS público ele resolve e com o padrão não, você isolou o culpado."},
      escalate:"<strong>Quando chamar:</strong> se o DNS do provedor falha sempre, cobre o suporte ou mantenha um DNS público."
    },
    r_certificado: {
      type:"result", tone:"warn", badge:"Diagnóstico provável · Certificado / relógio", layer:4,
      title:"Erro de certificado: relógio ou o próprio site",
      why:"O navegador não confia na identidade do site. As causas mais comuns são data/hora errada no seu aparelho e certificado vencido no servidor do site.",
      steps:["Confira se data, hora e fuso do aparelho estão automáticos. Relógio errado é a causa número um.","Teste o site no 4G/5G: se o erro continua lá, o certificado do site venceu — problema deles.","Não clique em “continuar mesmo assim” em banco, e-mail ou qualquer site com senha."],
      test:{cmd:"—", expect:"Aqui o teste é o relógio: ajuste para automático, feche e reabra o navegador. Se o erro sumir, era isso."},
      escalate:"<strong>Quando chamar:</strong> se for site de empresa/serviço e o erro aparece para todo mundo, avise o responsável pelo site."
    },
    r_erro_servidor: {
      type:"result", tone:"info", badge:"Diagnóstico provável · Servidor do site", layer:4,
      title:"O site responde, mas entrega erro (404/500/502)",
      why:"Se aparece código de erro, sua conexão chegou até o servidor — quem falhou foi ele. 404 é página que não existe; 500/502 é erro interno ou manutenção do serviço.",
      steps:["Confira se o endereço está completo e correto (link antigo pode apontar para página removida).","Volte para a página inicial do site e navegue até onde queria.","Espere e tente mais tarde em caso de 500/502: é instabilidade do lado deles."],
      test:{cmd:"ping google.com", expect:"Respondendo normalmente, sua rede está fora de suspeita. O erro é do destino."},
      escalate:"<strong>Quando chamar:</strong> o suporte do próprio site/serviço, se o erro persistir — não o seu provedor."
    },
    r_timeout_site: {
      type:"result", tone:"warn", badge:"Diagnóstico provável · Caminho até o site", layer:3,
      title:"O site não responde a tempo a partir da sua rede",
      why:"Carregar até o tempo esgotar, com outros sites normais, sugere rota ruim até aquele destino, bloqueio do seu IP pelo site ou DNS apontando para um endereço morto.",
      steps:["Teste no 4G/5G para confirmar que o site está vivo.","Troque o DNS para 8.8.8.8 ou 1.1.1.1 e teste de novo.","Reinicie modem e roteador: às vezes você pega um IP novo e o bloqueio some.","Se for site de trabalho, avise o suporte deles com seu IP público e horário do erro."],
      test:{cmd:"tracert nome-do-site.com", expect:"Veja onde os saltos param de responder. Travou depois de sair da sua rede? O problema está no caminho, não na sua casa."},
      escalate:"<strong>Quando chamar:</strong> se só esse destino falha há dias, o provedor pode verificar a rota; o site pode verificar bloqueio de IP."
    },
    r_sinal_fraco: {
      type:"result", tone:"warn", badge:"Diagnóstico provável · Sinal Wi-Fi", layer:1,
      title:"Longe do roteador, o sinal chega fraco",
      why:"Parede, laje, espelho e distância comem o Wi-Fi. Perto funciona, longe trava: isso é cobertura, não velocidade do plano. Contratar plano maior não conserta cômodo sem sinal.",
      steps:["Mova o roteador para um ponto alto e central da casa, fora de móvel fechado.","Use a rede 2.4 GHz nos cômodos distantes: ela é mais lenta no papel, mas atravessa parede melhor.","Para casa grande ou com laje, considere um repetidor bem posicionado ou rede mesh — repetidor no cômodo já sem sinal não faz milagre.","TV e computador de trabalho agradecem um cabo, se for viável."],
      test:{cmd:"ping 192.168.0.1", expect:"Compare perto e longe do roteador (troque pelo IP dele). Longe, o tempo sobe e aparecem perdas: é o sinal, medido."},
      escalate:"<strong>Quando chamar:</strong> se o roteador é do provedor e a cobertura é ruim mesmo em casa pequena, peça avaliação do equipamento."
    },
    r_resolvido_lento: {
      type:"result", tone:"ok", badge:"Resolvido · Aparelho ocupado", layer:0,
      title:"O aparelho estava disputando com ele mesmo",
      why:"Download de atualização, backup e sincronização consomem banda e processamento. Pausar liberou o caminho — a internet nunca esteve lenta, estava ocupada.",
      steps:["Agende backup e atualizações grandes para a madrugada, se o aparelho permitir.","Em dia de jogo ou reunião importante, pause sincronizações pesadas.","Se a casa inteira sofre quando um aparelho faz backup, o upload do plano pode ser o gargalo."],
      test:{cmd:"ping 8.8.8.8", expect:"Com tudo pausado, o tempo deve ficar baixo e estável. Voltou a subir ao retomar o backup? Confirmado."},
      escalate:"<strong>Fique de olho:</strong> se um único aparelho derruba a casa toda, vale limitar a velocidade dele no roteador, se houver esse recurso."
    },
    r_aparelho_lento: {
      type:"result", tone:"warn", badge:"Diagnóstico provável · Aparelho", layer:0,
      title:"Um aparelho lento sozinho, mesmo reiniciado",
      why:"Com os outros normais, sobram: Wi-Fi antigo/limitado do aparelho, disco ou memória no limite, superaquecimento ou software pesando. Nem toda lentidão é rede.",
      steps:["Teste esse aparelho por cabo ou colado no roteador para separar sinal de desempenho.","Atualize sistema e drivers; desinstale o que você não usa.","Confira espaço livre e, em computador, o uso de disco/memória no Gerenciador de Tarefas.","Compare com outro aparelho no mesmo lugar: se o outro voa, o limite é desse aparelho."],
      test:{cmd:"ping 192.168.0.1", expect:"Se até o roteador responde devagar a partir dele (e rápido a partir de outro), o problema está na placa/Wi-Fi desse aparelho."},
      escalate:"<strong>Quando chamar:</strong> assistência do aparelho. Trocar de plano de internet não acelera aparelho limitado."
    },
    r_saturacao: {
      type:"result", tone:"warn", badge:"Diagnóstico provável · Rede saturada", layer:1,
      title:"Muita gente (e muito download) para o mesmo cano",
      why:"A banda é dividida entre todos. Download de jogo e backup saturam principalmente o upload — e quando o upload entope, até abrir site fica lento, porque os pedidos também precisam sair.",
      steps:["Pause ou limite downloads e backups durante reunião, aula ou jogo online.","Se o roteador tiver QoS/controle de banda, ative e priorize trabalho e chamadas.","Combine horários: download pesado de madrugada não briga com ninguém.","Se a casa cresceu em aparelhos e uso, aí sim vale avaliar um plano maior — com o teste por cabo como prova."],
      test:{cmd:"ping 8.8.8.8", expect:"Rode com o download ativo e depois pausado. Se o tempo despenca ao pausar, você mediu a saturação."},
      escalate:"<strong>Quando chamar:</strong> ninguém, por enquanto. É gestão da rede de casa — e, se for o caso, renegociação de plano com dados na mão."
    },
    r_provedor_lento: {
      type:"result", tone:"bad", badge:"Diagnóstico provável · Provedor / equipamento", layer:2,
      title:"Por cabo e muito abaixo do plano: cobre o provedor",
      why:"Teste por cabo, sem downloads rodando, entregando muito menos que o contratado não é Wi-Fi nem “uso da casa”. É provedor entregando menos, equipamento antigo limitando ou problema na instalação.",
      steps:["Repita o teste em dois horários diferentes e anote os resultados (print ajuda).","Reinicie modem e roteador e teste de novo, ainda por cabo.","Confira se o cabo e a placa do computador suportam a velocidade do plano (cabo/placa antigos limitam a 100 mega).","Ligue para o provedor com os números: plano, resultado por cabo, horários. Peça protocolo."],
      test:{cmd:"ping 8.8.8.8", expect:"Tempo alto ou perda de pacotes mesmo por cabo reforça que o problema está fora da sua rede local."},
      escalate:"<strong>Quando chamar:</strong> agora, com os testes anotados. Velocidade muito abaixo do plano de forma constante é motivo de reparo ou desconto, conforme o contrato."
    },
    r_latencia: {
      type:"result", tone:"warn", badge:"Diagnóstico provável · Latência / interferência", layer:1,
      title:"Velocidade ok no teste, mas trava no uso: olhe a latência",
      why:"Teste de velocidade mede “largura do cano”; travamento em chamada e jogo costuma ser latência (tempo de resposta) e perda de pacotes — muito causados por Wi-Fi congestionado e interferência de vizinhos.",
      steps:["Teste por cabo ou bem perto do roteador: se parar de travar, é o Wi-Fi.","Prefira a rede 5 GHz perto do roteador: menos vizinhos disputando.","Troque o canal do Wi-Fi nas configurações do roteador, principalmente em prédio.","Afaste o roteador de micro-ondas, babá eletrônica e outros eletrônicos."],
      test:{cmd:"ping 8.8.8.8", expect:"Observe por 30 segundos: tempo pulando (20ms → 300ms) ou “tempo esgotado” é latência/perda. Estável e baixo por cabo confirma o Wi-Fi como culpado."},
      escalate:"<strong>Quando chamar:</strong> se por cabo a latência também oscila muito, registre horários e cobre o provedor."
    }
  };

  var stage = document.getElementById("stage");
  var stepLabel = document.getElementById("stepLabel");
  var branchLabel = document.getElementById("branchLabel");
  var progressBar = document.getElementById("progressBar");
  var backBtn = document.getElementById("backBtn");
  var restartBtn = document.getElementById("restartBtn");
  var trailBox = document.getElementById("trailBox");
  var mapBox = document.getElementById("map");
  var mapStatus = document.getElementById("mapStatus");

  var currentId = "start";
  var history = []; /* {nodeId, question, answer} */

  function esc(s){
    return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }

  function renderMap(node){
    var html = "";
    LAYERS.forEach(function(layer, i){
      var cls = "map-node";
      if(node.type === "result" && node.layer === i) cls += (node.tone === "ok" ? " active" : " suspect");
      else if(node.type !== "result" && node.layer === i) cls += " active";
      html += '<div class="' + cls + '"><span class="ic">' + ICONS[layer.icon] + '</span>' +
              '<span><b>' + esc(layer.name) + '</b><span>' + esc(layer.sub) + '</span></span></div>';
      if(i < LAYERS.length - 1) html += '<div class="map-link"></div>';
    });
    mapBox.innerHTML = html;

    if(node.type === "result"){
      mapStatus.textContent = node.tone === "ok"
        ? "Diagnóstico fechado: " + LAYERS[node.layer].name.toLowerCase() + " era o ponto — e já foi resolvido no caminho."
        : "Suspeito principal: " + LAYERS[node.layer].name + ". É nessa camada que vale agir primeiro.";
    } else if(node.layer === null || node.layer === undefined){
      mapStatus.textContent = "Ainda investigando. Comece pelo sintoma.";
    } else {
      mapStatus.textContent = "Investigando agora: " + LAYERS[node.layer].name + ".";
    }
  }

  function renderTrail(){
    if(!history.length){
      trailBox.innerHTML = '<p class="trail-empty">Nenhuma resposta ainda.</p>';
      return;
    }
    var html = '<ol class="trail">';
    history.forEach(function(h){
      html += '<li><span class="t-q">' + esc(h.question) + '</span>' + esc(h.answer) + '</li>';
    });
    html += '</ol>';
    trailBox.innerHTML = html;
  }

  function render(){
    var node = NODES[currentId];
    var step = history.length + 1;
    stepLabel.textContent = node.type === "result" ? "DIAGNÓSTICO" : "PASSO " + step;
    branchLabel.textContent = node.branch ? node.branch.toUpperCase() : "";
    var pct = node.type === "result" ? 100 : Math.min(12 + history.length * 22, 88);
    progressBar.style.width = pct + "%";
    backBtn.disabled = history.length === 0;

    renderMap(node);
    renderTrail();

    if(node.type === "result"){
      renderResult(node);
    } else {
      renderQuestion(node);
    }
  }

  function renderQuestion(node){
    var html = "";
    html += '<span class="q-tag">' + esc(node.tag) + '</span>';
    html += '<h2 class="question">' + esc(node.q) + '</h2>';
    html += '<p class="q-help">' + node.help + '</p>';
    if(node.type === "action" && node.steps){
      html += '<div class="action-box"><strong>Faça isso agora, nesta ordem:</strong><ol>';
      node.steps.forEach(function(s){ html += '<li>' + s + '</li>'; });
      html += '</ol></div>';
    }
    html += '<div class="options">';
    node.options.forEach(function(opt, i){
      html += '<button class="option" type="button" data-opt="' + i + '">' +
        '<span class="ic">' + ICONS[opt.icon || "question"] + '</span>' +
        '<span class="txt">' + esc(opt.label) + (opt.sub ? '<small>' + esc(opt.sub) + '</small>' : '') + '</span>' +
        '<span class="arrow" aria-hidden="true">›</span></button>';
    });
    html += '</div>';
    stage.innerHTML = html;

    var buttons = stage.querySelectorAll(".option");
    buttons.forEach(function(btn){
      btn.addEventListener("click", function(){
        var opt = node.options[Number(btn.getAttribute("data-opt"))];
        history.push({nodeId: currentId, question: node.q, answer: opt.label});
        currentId = opt.next;
        render();
        document.getElementById("simulador").scrollIntoView({behavior:"smooth", block:"start"});
      });
    });
  }

  function renderResult(node){
    var html = '<div class="result">';
    html += '<span class="result-badge ' + node.tone + '">' + esc(node.badge) + '</span>';
    html += '<h2 class="question">' + esc(node.title) + '</h2>';
    html += '<p class="result-why">' + node.why + '</p>';

    html += '<h3>O que fazer agora</h3><ol class="steps">';
    node.steps.forEach(function(s){ html += '<li><span>' + s + '</span></li>'; });
    html += '</ol>';

    if(node.test && node.test.cmd !== "—"){
      html += '<h3>Teste para confirmar</h3><div class="test-box">' +
        '<div class="cmd"><span>' + esc(node.test.cmd) + '</span>' +
        '<button class="copy-btn" type="button" data-copy="' + esc(node.test.cmd) + '">Copiar comando</button></div>' +
        '<p>' + node.test.expect + '</p></div>';
    } else if(node.test){
      html += '<h3>Como confirmar</h3><div class="escalate">' + node.test.expect + '</div>';
    }

    if(node.escalate){
      html += '<div class="escalate">' + node.escalate + '</div>';
    }

    html += '<div class="result-actions">' +
      '<button class="btn-copy-summary" type="button" id="copySummary">Copiar resumo do diagnóstico</button>' +
      '<button class="btn-nav" type="button" id="againBtn">Testar outro sintoma</button>' +
      '</div>' +
      '<p class="toast" id="toast" role="status"></p>';
    html += '</div>';
    stage.innerHTML = html;

    bindCopyButtons(stage);

    document.getElementById("againBtn").addEventListener("click", restart);
    document.getElementById("copySummary").addEventListener("click", function(){
      var lines = ["Internet caiu, e agora? — resumo do diagnóstico", ""];
      history.forEach(function(h, i){
        lines.push((i + 1) + ". " + h.question);
        lines.push("   → " + h.answer);
      });
      lines.push("");
      lines.push("Diagnóstico provável: " + node.title);
      lines.push(node.why.replace(/<[^>]+>/g, ""));
      if(node.test && node.test.cmd !== "—"){
        lines.push("");
        lines.push("Teste para confirmar: " + node.test.cmd);
      }
      copyText(lines.join("\n"), function(ok){
        showToast(ok ? "Resumo copiado. Você pode colar onde quiser — inclusive na conversa com o suporte." :
                       "Não consegui copiar automaticamente. Selecione o texto do diagnóstico e copie manualmente.");
      });
    });
  }

  function showToast(msg){
    var toast = document.getElementById("toast");
    if(!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
  }

  function copyText(text, done){
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(function(){ done(true); }, function(){ fallback(); });
    } else {
      fallback();
    }
    function fallback(){
      try{
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        done(ok);
      }catch(e){ done(false); }
    }
  }

  function bindCopyButtons(scope){
    var btns = (scope || document).querySelectorAll("[data-copy]");
    btns.forEach(function(btn){
      if(btn.getAttribute("data-bound")) return;
      btn.setAttribute("data-bound", "1");
      btn.addEventListener("click", function(){
        var original = btn.textContent;
        copyText(btn.getAttribute("data-copy"), function(ok){
          btn.textContent = ok ? "Copiado!" : "Copie manualmente";
          setTimeout(function(){ btn.textContent = original; }, 1800);
        });
      });
    });
  }

  function restart(){
    currentId = "start";
    history = [];
    render();
    document.getElementById("simulador").scrollIntoView({behavior:"smooth", block:"start"});
  }

  backBtn.addEventListener("click", function(){
    if(!history.length) return;
    var last = history.pop();
    currentId = last.nodeId;
    render();
  });
  restartBtn.addEventListener("click", restart);

  bindCopyButtons(document);
  render();
})();
