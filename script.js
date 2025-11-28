/* AQUI É O CÉREBRO DO SITE JAVASCRIPT */

// Variável que guarda os dados do usuário
let usuarioAtual = null;
let questoesFixas = [];
let timerJogo = null;
let pontosDaPartida = 0;

// FUNÇÕES DE INICIALIZAÇÃO

// Quando o site abre, roda isso aqui
window.onload = function() {
    carregarUsuario();
    As100Questoes();
}

function mudarPagina(idPagina) {
    // Esconde todas as páginas
    let paginas = document.querySelectorAll('.pagina');
    paginas.forEach(p => p.classList.remove('visivel'));
    
    // Mostra a escolhida
    document.getElementById(idPagina).classList.add('visivel');
    
    // Atualiza botões do menu
    let botoes = document.querySelectorAll('nav button');
    botoes.forEach(b => b.classList.remove('ativo'));
}

// SISTEMA DE USUÁRIO

function carregarUsuario() {
    // 1. Tenta pegar dados do PHP (se estiver usando Login Real)
    let dadosPHP = (typeof usuarioLogadoPHP !== 'undefined') ? usuarioLogadoPHP : null;
    
    // 2. Tenta pegar dados do Navegador (se estiver jogando agora)
    let dadosLocais = localStorage.getItem('usuario_pedacinho');
    let local = dadosLocais ? JSON.parse(dadosLocais) : null;

    // DECISÃO: QUEM MANDA?
    
    if (dadosPHP) {
        // Se tem login no banco, começamos com ele
        usuarioAtual = dadosPHP;
        
        // TRUQUE: Se o navegador tiver dados mais atuais do mesmo usuário, usamos eles!
        if (local && local.email === usuarioAtual.email) {
            if ((local.estrelas || 0) > (usuarioAtual.estrelas || 0)) {
                usuarioAtual.estrelas = local.estrelas;
                usuarioAtual.provasFeitas = local.provasFeitas;
            }
            if ((local.recorde || 0) > (usuarioAtual.recorde || 0)) {
                usuarioAtual.recorde = local.recorde;
            }
            if ((local.questaoAtual || 0) > (usuarioAtual.questaoAtual || 0)) {
                usuarioAtual.questaoAtual = local.questaoAtual;
            }
        }
    } 
    else if (local) {
        // Se não tem PHP mas tem local, usa local (Modo Offline)
        usuarioAtual = local;
    } 
    else {
        // Se não tem nada, mostra tela de login
        mostrarTelaLogin();
        return;
    }

    if(!usuarioAtual.questaoAtual) usuarioAtual.questaoAtual = 0;
    if(!usuarioAtual.recorde) usuarioAtual.recorde = 0;
    if(!usuarioAtual.estrelas) usuarioAtual.estrelas = 0;
    if(!usuarioAtual.provasFeitas) usuarioAtual.provasFeitas = [false,false,false,false,false];

    mostrarTelaBemVindo();
}

function mostrarTelaLogin() {
    document.getElementById('area-login-cadastro').style.display = 'block';
    document.getElementById('area-bem-vindo').style.display = 'none';
    document.getElementById('menu-navegacao').style.display = 'none';
}

function mostrarTelaBemVindo() {
    document.getElementById('area-login-cadastro').style.display = 'none';
    document.getElementById('area-bem-vindo').style.display = 'block';
    document.getElementById('menu-navegacao').style.display = 'flex';
    
    // Preenche tudo na tela
    if(document.getElementById('nome-user-ola')) 
        document.getElementById('nome-user-ola').innerText = usuarioAtual.nome;
        
    document.getElementById('nome-usuario-display').innerText = usuarioAtual.nome;
    document.getElementById('email-usuario-display').innerText = usuarioAtual.email;
    document.getElementById('progresso-txt').innerText = usuarioAtual.questaoAtual;
    
    let recordeEl = document.getElementById('recorde-maximo');
    if(recordeEl) recordeEl.innerText = usuarioAtual.recorde;
    
    let recordeUser = document.getElementById('recorde-maximo-user');
    if(recordeUser) recordeUser.innerText = usuarioAtual.recorde;
    
    atualizarEstrelas();
    atualizarListaProvas();
}

function sairDaConta() {
    localStorage.removeItem('usuario_pedacinho');
    window.location.href = 'logout.php';
}

function excluirConta() {
    if(confirm("Tem certeza? Isso vai apagar sua conta para sempre!")) {
        localStorage.removeItem('usuario_pedacinho');
        window.location.href = 'excluir.php';
    }
}

function atualizarEstrelas() {
    let html = "";
    for(let i=0; i<5; i++) {
        if(i < usuarioAtual.estrelas) {
            html += "⭐ ";
        } else {
            html += "<span class='estrela-cinza'>★</span> ";
        }
    }
    document.getElementById('painel-estrelas').innerHTML = html;
}

function salvarProgresso() {
    localStorage.setItem('usuario_pedacinho', JSON.stringify(usuarioAtual));
    
    // Atualiza os textos na tela
    document.getElementById('progresso-txt').innerText = usuarioAtual.questaoAtual;
    
    let recordeEl = document.getElementById('recorde-maximo');
    if(recordeEl) recordeEl.innerText = usuarioAtual.recorde || 0;
    
    let recordeUser = document.getElementById('recorde-maximo-user');
    if(recordeUser) recordeUser.innerText = usuarioAtual.recorde || 0;
    
    atualizarListaProvas();

    fetch('salvar_progresso.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            recorde: usuarioAtual.recorde,
            estrelas: usuarioAtual.estrelas,
            questaoAtual: usuarioAtual.questaoAtual
        })
    })
    .then(response => console.log("Progresso salvo no banco!"))
    .catch(error => console.error("Erro ao salvar:", error));
}

// PÁGINA EXPLICAÇÕES
function mostrarExplicacao(simbolo) {
    let titulo = document.getElementById('titulo-explicacao');
    let texto = document.getElementById('texto-explicacao');
    let exemplo = document.getElementById('exemplo-explicacao');
    let box = document.getElementById('box-explicacao');

    box.style.display = 'block';

    if(simbolo === '+') {
        titulo.innerText = "O que é a Adição? (A Mágica de Juntar)";
        texto.innerHTML = `
            Imagine que você tem uma caixa de brinquedos. A Adição é simplesmente a mágica de juntar coisas. É quando a gente pega um pouquinho daqui, um pouquinho dali, e vê quanto ficou tudo junto!
            <br><br>
            <strong>Vamos imaginar uma história:</strong>
            <br><br>
            <strong>A lancheira das Maçãs 🍎</strong><br>
            Imagine que você tem 2 maçãs na sua lancheira.<br>
            Sua mãe achou que você estava com muita fome e te deu mais 1 maçã.<br>
            Agora, vamos contar todas juntas?<br>
            Você tinha: 🍎🍎<br>
            Ganhou mais: 🍎<br>
            Ficou com: 🍎🍎🍎 (3 maçãs!)<br>
            Isso é adição! Você "adicionou" (juntou) a maçã da mamãe com as suas.
            <br><br>
            <strong>O Sinalzinho da Cruz (+)</strong><br>
            Na matemática, usamos um símbolo especial que parece uma cruzinha: <strong>+</strong>.<br>
            Ele se chama MAIS. Toda vez que você ver o +, significa: "Opa! Hora de juntar tudo!".
            <br><br>
            <strong>O Resultado (=)</strong><br>
            Para mostrar quanto deu, usamos o sinal de IGUAL: <strong>=</strong>.<br>
            Ele funciona como um "TA-DÁÁÁ! Aqui está a resposta!".
        `;
        exemplo.innerText = "Então, a conta das maçãs fica assim:\n2 + 1 = 3";

    } else if(simbolo === '-') {
        titulo.innerText = "O que é a Subtração? (A Mágica de Tirar)";
        texto.innerHTML = `
            A Subtração é o contrário da adição. É a mágica de tirar, perder ou comer! É quando a gente tem um monte de coisas e algumas vão embora.
            <br><br>
            <strong>Vamos imaginar uma história deliciosa:</strong>
            <br><br>
            <strong>O Mistério dos Biscoitos 🍪</strong><br>
            Imagine que você tem um prato com 5 biscoitos quentinhos.<br>
            Aí, você ficou com fome e comeu 2 biscoitos (nhac, nhac!).<br>
            Quantos sobraram no prato?<br>
            Você tinha: 🍪🍪🍪🍪🍪<br>
            Comeu (tirou): 🍪🍪<br>
            Sobraram: 🍪🍪🍪 (3 biscoitos!)<br>
            Isso é subtração! Você "subtraiu" (tirou) os biscoitos que comeu.
            <br><br>
            <strong>O Sinalzinho de Menos (-)</strong><br>
            Para fazer essa conta, usamos um tracinho deitado: <strong>-</strong>.<br>
            Ele se chama MENOS. Quando você vê o -, significa: "Alguém vai perder alguma coisa aqui!".
        `;
        exemplo.innerText = "A conta dos biscoitos fica assim:\n5 - 2 = 3";

    } else if(simbolo === 'x') {
        titulo.innerText = "O que é a Multiplicação? (A Super Soma Rápida)";
        texto.innerHTML = `
            A Multiplicação parece um superpoder! Ela serve para somar o mesmo número muitas vezes, mas bem rapidinho, sem cansar a cabeça.
            <br><br>
            <strong>Vamos ver como esse poder funciona:</strong>
            <br><br>
            <strong>As Caixas de Presente 🎁</strong><br>
            Imagine que você vai dar presentes para 3 amigos.<br>
            Você comprou 3 caixas. Dentro de CADA caixa, tem 2 bonecos.<br>
            Quantos bonecos você comprou ao todo?<br>
            Você poderia somar: 2 + 2 + 2... mas demora!<br>
            Com a multiplicação, você pensa: "São 3 caixas VEZES 2 bonecos".<br>
            Caixa 1 (🤖🤖) + Caixa 2 (🤖🤖) + Caixa 3 (🤖🤖) = 6 bonecos!
            <br><br>
            <strong>O Sinal de Vezes (x)</strong><br>
            Para usar esse superpoder, usamos o Xis: <strong>x</strong>.<br>
            Ele se chama VEZES. Ele diz: "Repete esse número várias vezes pra mim!".
        `;
        exemplo.innerText = "A conta dos presentes fica assim:\n3 x 2 = 6";

    } else if(simbolo === '/') {
        titulo.innerText = "O que é a Divisão? (A Mágica de Repartir)";
        texto.innerHTML = `
            A Divisão é a mágica da amizade e da justiça! Ela serve para repartir as coisas em partes iguais, para que ninguém fique triste.
            <br><br>
            <strong>Vamos imaginar uma história de festa:</strong>
            <br><br>
            <strong>A Pizza da Turma 🍕</strong><br>
            Imagine que chegou uma pizza com 8 fatias.<br>
            Você está com mais 3 amigos (então são 4 pessoas na mesa).<br>
            Quantas fatias cada um pode comer para ser justo?<br>
            A gente pega as 8 fatias e vai dando uma pra cada um até acabar.<br>
            No final, cada amigo ganha 2 fatias!<br>
            Isso é dividir: pegar um grandão e transformar em pedacinhos iguais.
            <br><br>
            <strong>O Sinal de Dividir (÷)</strong><br>
            Para ser justo, usamos um tracinho com dois pontos: <strong>÷</strong>.<br>
            Ele se chama DIVIDIDO POR. Ele pergunta: "Em quantos pedaços iguais vamos cortar isso?".
        `;
        exemplo.innerText = "A conta da pizza fica assim:\n8 ÷ 4 = 2";
    }
}

// PÁGINA ATIVIDADES 
function As100Questoes() {
    // Limpa a lista antes de começar
    questoesFixas = [];
    let q;

    // QUESTÃO 1
    q = {};
    q.imagem = "atv/q1.png";      
    q.resposta = 7;            
    q.opcoes = [7, 6, 8, 5];   
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);
    
    // QUESTÃO 2
    q = {};
    q.imagem = "atv/q2.png";
    q.resposta = 7; 
    q.opcoes = [5, 4, 6, 7];
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);

    // QUESTÃO 3 
    q = {};
    q.imagem = "atv/q3.png";
    q.resposta = 9; 
    q.opcoes = [10, 11, 9, 12];
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);

    // QUESTÃO 4
    q = {};
    q.imagem = "atv/q4.png";      
    q.resposta = 9;            
    q.opcoes = [9, 10, 8, 12];   
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);

    // QUESTÃO 5
    q = {};
    q.imagem = "atv/q5.png";      
    q.resposta = 6;            
    q.opcoes = [9, 6, 7, 5];   
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);

    // QUESTÃO 6
    q = {};
    q.imagem = "atv/q6.png";      
    q.resposta = 8;            
    q.opcoes = [9, 6, 8, 5];   
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);

    // QUESTÃO 7
    q = {};
    q.imagem = "atv/q7.png";      
    q.resposta = 5;            
    q.opcoes = [5, 4, 6, 3];   
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);

    // QUESTÃO 8
    q = {};
    q.imagem = "atv/q8.png";      
    q.resposta = 8;            
    q.opcoes = [9, 10, 8, 7];   
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);

    // QUESTÃO 9
    q = {};
    q.imagem = "atv/q9.png";      
    q.resposta = 7;            
    q.opcoes = [7, 9, 8, 6];   
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);

    // QUESTÃO 10
    q = {};
    q.imagem = "atv/q10.png";      
    q.resposta = 6;            
    q.opcoes = [7, 5, 6, 3];   
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);

    // QUESTÃO 11
    q = {};
    q.imagem = "atv/q11.png";      
    q.resposta = 9;            
    q.opcoes = [9, 8, 10, 11];   
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);

    // QUESTÃO 12
    q = {};
    q.imagem = "atv/q12.png";      
    q.resposta = 7;            
    q.opcoes = [8, 9, 7, 10];   
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);

    // QUESTÃO 13
    q = {};
    q.imagem = "atv/q13.png";      
    q.resposta = 7;            
    q.opcoes = [9, 8, 7, 6];   
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);

    // QUESTÃO 14
    q = {};
    q.imagem = "atv/q14.png";      
    q.resposta = 6;            
    q.opcoes = [7, 6, 8, 5];   
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);

    // QUESTÃO 15
    q = {};
    q.imagem = "atv/q15.png";      
    q.resposta = 5;            
    q.opcoes = [6, 4, 7, 5];   
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);

    // QUESTÃO 16
    q = {};
    q.imagem = "atv/q16.png";      
    q.resposta = 6;            
    q.opcoes = [7, 5, 6, 8];   
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);

    // QUESTÃO 17
    q = {};
    q.imagem = "atv/q17.png";      
    q.resposta = 5;            
    q.opcoes = [6, 5, 7, 4];   
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);

    // QUESTÃO 18
    q = {};
    q.imagem = "atv/q18.png";      
    q.resposta = 8;            
    q.opcoes = [9, 10, 8, 11];   
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);

    // QUESTÃO 19
    q = {};
    q.imagem = "atv/q19.png";      
    q.resposta = 8;            
    q.opcoes = [8, 11, 9, 12];   
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);

    // QUESTÃO 20
    q = {};
    q.imagem = "atv/q20.png";      
    q.resposta = 12;            
    q.opcoes = [11, 10, 13, 12];   
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);

    // QUESTÃO 21
    q = {};
    q.imagem = "atv/q21.png";      
    q.resposta = 3;            
    q.opcoes = [2, 3, 4, 5];   
    q.opcoes.sort(() => Math.random() - 0.5);
    questoesFixas.push(q);
    
    let totalCriadas = questoesFixas.length;
    
    for(let i = totalCriadas + 1; i <= 100; i++) {
        let qAuto = {};
        qAuto.imagem = "atv/q1.png"; 
        qAuto.resposta = 7;
        qAuto.opcoes = [7, 6, 8, 5];
        qAuto.texto = "Questão em construção...";
        qAuto.opcoes.sort(() => Math.random() - 0.5);
        questoesFixas.push(qAuto);
    }
}

function iniciarJornada() {
    document.getElementById('intro-atividades').style.display = 'none';
    document.getElementById('palco-questao').style.display = 'block';
    carregarQuestaoNaTela();
}

function carregarQuestaoNaTela() {
    let idx = usuarioAtual.questaoAtual;
    
    if(idx >= 100) {
        mostrarPopup("PARABÉNS!", "Você completou TODAS as 100 questões! Você é um gênio!");
        return;
    }

    let questao = questoesFixas[idx];
    
    // Tenta atualizar o número
    let numQ = document.getElementById('num-q-atual');
    if(numQ) numQ.innerText = idx + 1;
    
    // CARREGANDO A IMAGEM
    let imgElement = document.getElementById('img-enunciado');
    let textoElement = document.getElementById('enunciado-questao');

    if(imgElement) {
        imgElement.src = questao.imagem; 
        
        // Se a imagem falhar, mostra texto
        imgElement.onerror = function() {
            this.style.display = 'none';
            if(textoElement) {
                textoElement.style.display = 'block';
                textoElement.innerText = questao.texto || "Erro na imagem";
            }
        }
        // Se carregar, mostra imagem
        imgElement.onload = function() {
            this.style.display = 'block';
            if(textoElement) textoElement.style.display = 'none';
        }
    } else {
        // Fallback se não tem tag img
        if(textoElement) {
            textoElement.style.display = 'block';
            textoElement.innerText = questao.texto;
        }
    }

    let setaNext = document.getElementById('seta-next');
    if(setaNext) setaNext.style.display = 'none';

    let divBotoes = document.getElementById('botoes-resposta');
    if(divBotoes) {
        divBotoes.innerHTML = ""; 
        questao.opcoes.forEach(opcao => {
            let btn = document.createElement('button');
            btn.className = 'btn-opcao';
            btn.innerText = opcao;
            btn.onclick = function() { verificarRespostaAtividade(opcao, questao.resposta, btn) };
            divBotoes.appendChild(btn);
        });
    }
}

function verificarRespostaAtividade(escolha, correta, elementoBtn) {
    if(escolha === correta) {
        elementoBtn.style.backgroundColor = '#66BB6A';
        elementoBtn.style.color = 'white';
        // Mostra seta pra próxima
        document.getElementById('seta-next').style.display = 'block';
    } else {
        elementoBtn.style.backgroundColor = '#EF5350';
        alert("Ops, tente de novo!");
    }
}

function proximaQuestao() {
    usuarioAtual.questaoAtual++;
    salvarProgresso();
    
    // Verifica se desbloqueou prova
    if(usuarioAtual.questaoAtual % 20 === 0) {
        mostrarPopup("NOVA PROVA!", "Você desbloqueou uma nova prova na aba Provas!");
    }
    
    carregarQuestaoNaTela();
}

// PÁGINA TESTE

function iniciarJogoRapido() {
    document.getElementById('menu-teste').style.display = 'none';
    document.getElementById('jogo-ativo').style.display = 'block';
    
    pontosDaPartida = 0; // COMEÇA COM ZERO
    
    novaRodadaJogo();
}

function novaRodadaJogo() {
    // Cria a conta matemática (ex: 5 + ? = 10)
    let a = Math.floor(Math.random() * 10) + 1;
    let b = Math.floor(Math.random() * 10) + 1;
    let res = a + b;
    
    // Coloca a conta na tela
    document.getElementById('conta-na-tela').innerText = `${a} + ? = ${res}`;
    
    // Cria as opções de resposta
    let opcoes = [b, b+1, b-1, b+2];
    opcoes.sort(() => Math.random() - 0.5); // Embaralha

    let div = document.getElementById('opcoes-jogo');
    div.innerHTML = "";
    
    opcoes.forEach(op => {
        let btn = document.createElement('button');
        btn.className = 'btn-opcao';
        btn.innerText = op;
        
        // LÓGICA DO CLIQUE
        btn.onclick = function() {
            if(op === b) {
                // ACERTOU
                pontosDaPartida++; // GANHA 1 PONTO AQUI
                
                clearInterval(timerJogo); // Para o tempo
                novaRodadaJogo(); // Começa a próxima imediatamente
            } else {
                // ERROU
                fimDeJogo('erro'); // Chama o Game Over
            }
        };
        
        div.appendChild(btn);
    });

    // Configura a Barra de Tempo
    let barra = document.getElementById('barra-tempo');
    barra.style.width = '100%';
    
    if(timerJogo) clearInterval(timerJogo);
    
    let tempo = 100;
    timerJogo = setInterval(() => {
        tempo -= 1; // Velocidade da barra
        barra.style.width = tempo + '%';

        setInterval          
        
        if(tempo <= 0) {
            fimDeJogo('tempo'); // O tempo acabou
        }
    }, 100);
}

function fimDeJogo(motivo) {
    clearInterval(timerJogo);
    
    let titulo = "";
    let mensagem = "";

    // Verifica se bateu o recorde
    if(pontosDaPartida > (usuarioAtual.recorde || 0)) {
        usuarioAtual.recorde = pontosDaPartida;
        salvarProgresso();
        
        // Atualiza o texto na tela inicial do jogo
        document.getElementById('recorde-maximo').innerText = usuarioAtual.recorde;
        
        mensagem = `UAU! NOVO RECORDE! 🏆 Você fez ${pontosDaPartida} pontos!`;
    } else {
        mensagem = `Você fez ${pontosDaPartida} pontos. Tente bater seu recorde de ${usuarioAtual.recorde}!`;
    }

    if (motivo === 'tempo') {
        titulo = "O TEMPO ACABOU! ⏰";
    } else {
        titulo = "RESPOSTA ERRADA! 😔";
    }

    mostrarPopup(titulo, mensagem);

    document.getElementById('menu-teste').style.display = 'flex';
    document.getElementById('jogo-ativo').style.display = 'none';
}

// PÁGINA PROVAS
function atualizarListaProvas() {
    let container = document.getElementById('container-provas');
    container.innerHTML = "";

    for(let i=1; i<=5; i++) {
        // Lógica: Prova 1 libera na questao 20, Prova 2 na 40...
        let necessaria = i * 20;
        let desbloqueada = usuarioAtual.questaoAtual >= necessaria;
        let jaFez = usuarioAtual.provasFeitas[i-1];
        let classe = desbloqueada ? "item-prova" : "item-prova bloqueada";
        let textoBtn = jaFez ? "Refazer" : "Fazer Prova";
        let msg = desbloqueada ? `Liberada (Complete ${necessaria} atividades)` : `Bloqueada (Faça ${necessaria} atividades)`;

        // Se já ganhou estrela nessa
        let extra = jaFez ? "⭐ Concluída!" : "";

        let html = `
        <div class="${classe}">
            <div>
                <strong>Prova ${i}</strong> <br>
                <small>${msg} ${extra}</small>
            </div>
            <button class="btn-fazer-prova" onclick="comecarProva(${i})">${textoBtn}</button>
        </div>
        `;
        container.innerHTML += html;
    }
}

let provaAtualIndex = 0;
let acertosProva = 0;
let numProvaExecucao = 0;
let questaoProvaAtual = 1;

function comecarProva(numeroProva) {
    numProvaExecucao = numeroProva;
    acertosProva = 0;
    questaoProvaAtual = 1;
    
    // Esconde lista, mostra area de execução
    document.getElementById('container-provas').style.display = 'none';
    document.getElementById('area-prova-execucao').style.display = 'block';
    
    montarQuestaoProva();
}

function montarQuestaoProva() {
    if(questaoProvaAtual > 10) {
        finalizarProva();
        return;
    }

    document.getElementById('prova-q-num').innerText = questaoProvaAtual;
    
    // Prova 1 = soma facil, Prova 5 = divisão
    let n1 = Math.floor(Math.random() * (numProvaExecucao * 5)) + 1;
    let n2 = Math.floor(Math.random() * 5) + 1;
    let texto, resp;

    if(numProvaExecucao == 1) { 
        texto = `Quanto é ${n1} + ${n2}?`; resp = n1+n2; 
    } else if(numProvaExecucao == 2) {
            texto = `Quanto é ${n1+5} - ${n2}?`; resp = (n1+5)-n2;
    } else {
            texto = `Quanto é ${n1} x ${n2}?`; resp = n1*n2;
    }

    document.getElementById('prova-enunciado').innerText = texto;
    
    let div = document.getElementById('prova-opcoes');
    div.innerHTML = "";
    let ops = [resp, resp+1, resp-1, resp+2].sort(() => Math.random() - 0.5);

    ops.forEach(op => {
        let btn = document.createElement('button');
        btn.className = 'btn-opcao';
        btn.innerText = op;
        btn.onclick = () => {
            if(op == resp) acertosProva++;
            questaoProvaAtual++;
            montarQuestaoProva();
        };
        div.appendChild(btn);
    });
}

function finalizarProva() {
    document.getElementById('container-provas').style.display = 'flex';
    document.getElementById('area-prova-execucao').style.display = 'none';

    if(acertosProva >= 7) {
        if(!usuarioAtual.provasFeitas[numProvaExecucao-1]) {
            usuarioAtual.estrelas++;
            usuarioAtual.provasFeitas[numProvaExecucao-1] = true;
            salvarProgresso();
            mostrarPopup("PARABÉNS!", `Você acertou ${acertosProva}/10 e ganhou uma estrela!`);
        } else {
            mostrarPopup("MUITO BEM!", `Você acertou ${acertosProva}/10 de novo!`);
        }
    } else {
        mostrarPopup("POXA...", `Você acertou apenas ${acertosProva}/10. Precisa de 7 para passar. Tente de novo!`);
    }
    atualizarEstrelas();
    atualizarListaProvas();
}

// SISTEMA DE POPUP
function mostrarPopup(titulo, msg) {
    document.getElementById('overlay').style.display = 'block';
    let pop = document.getElementById('popup');
    pop.style.display = 'block';
    document.getElementById('popup-titulo').innerText = titulo;
    document.getElementById('popup-msg').innerText = msg;
}

function fecharPopup() {
    document.getElementById('overlay').style.display = 'none';
    document.getElementById('popup').style.display = 'none';
}