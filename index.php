<?php
session_start();

// LÓGICA DO PHP
$dadosJS = "null"; // Começa vazio

if(isset($_SESSION['id'])) {
    // Se a sessão existe, é porque tem alguém logado!
    $usuario = [
        "nome" => $_SESSION['nome'] ?? "Amigo",
        "email" => $_SESSION['email'] ?? "",
        "recorde" => $_SESSION['recorde'] ?? 0,
        "estrelas" => $_SESSION['estrelas'] ?? 0,
        "questaoAtual" => $_SESSION['questao_atual'] ?? 0,
        "provasFeitas" => [false, false, false, false, false]
    ];
    // Transforma em texto que o Javascript entende
    $dadosJS = json_encode($usuario);
}
?>

<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pedacinho do Saber</title>
    
    <!-- Importando fonte do Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@300;400;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">

    <!-- PONTE PHP -> JAVASCRIPT -->
    <script>
        const usuarioLogadoPHP = <?php echo $dadosJS; ?>;
    </script>

</head>
<body>

    <!-- CABEÇALHO -->
    <header>
        <div class="logo-area" onclick="mudarPagina('inicio')">
            <img src="img/logo.png" alt="" class="minha-logo">
            <h1>Pedacinho do Saber</h1>
        </div>
        
        <nav id="menu-navegacao" style="display: none;"> <!-- Escondido até logar -->
            <button onclick="mudarPagina('inicio')">Início</button>
            <button onclick="mudarPagina('explicacoes')">Explicações</button>
            <button onclick="mudarPagina('atividades')">Atividades</button>
            <button onclick="mudarPagina('teste')">Teste Rápido</button>
            <button onclick="mudarPagina('prova')">Provas</button>
            <button onclick="mudarPagina('usuario')">Usuário</button>
        </nav>
    </header>

    <!-- CONTEÚDO PRINCIPAL -->
    <main>

        <!-- PÁGINA INICIAL / LOGIN -->
        <section id="inicio" class="pagina visivel">
            <!-- IMAGENS LATERAIS DA PÁGINA INÍCIO -->
            <img src="img/num0.png" class="img-fixa esquerda" alt="" style="opacity: 0;">
            <img src="img/num1.png" class="img-fixa direita" alt="" style="opacity: 0;">
            
            <!-- ÁREA DE BEM-VINDO (SÓ APARECE SE TIVER LOGADO) -->
            <div id="area-bem-vindo" style="display: none;">
                <p class="frase-motivacional">Bem-vindo a uma nova aventura <br> o Aprendizado</p>
                <p>Olá, <span id="nome-user-ola">Amigo</span>!</p> <!-- Mostra o nome aqui -->
                
                <section id="beneficios">
                    <div class="grid-container">
                        <div class="card-beneficio">
                            <img src="img/matematica.png" alt="" class="icone-img">
                            <p><br>Entenda os conceitos básicos da matemática.</p>
                        </div>

                        <div class="card-beneficio">
                            <img src="img/atividades.png" alt="" class="icone-img">
                            <p><br>Mais de 100 atividades.</p>
                        </div>

                        <div class="card-beneficio">
                            <img src="img/prova.png" alt="" class="icone-img">
                            <p><br>Passe nas provas para granhar estrelas.</p>
                        </div>

                        <div class="card-beneficio">
                            <img src="img/cerebro.png" alt="" class="icone-img">
                            <p><br>Teste e melhore sua velocidade de pensamento.</p>
                        </div>
                    </div>
                </section>
                <button class="btn-grandao" onclick="mudarPagina('atividades')">COMEÇAR AVENTURA!</button>
            </div>

            <!-- ÁREA DE LOGIN / CADASTRO -->
            <div id="area-login-cadastro">
                
                <!-- FORMULÁRIO DE LOGIN (Para quem já tem conta) -->
                <div id="form-login-box">
                    <h2>Olá amiguinho!</h2>
                    <p>Para começar, entre na sua conta:</p>
                    <br>
                    <form action="login.php" method="POST" class="form-login">
                        <input type="email" name="email" placeholder="Email do responsável" required>
                        <input type="password" name="senha" placeholder="Senha secreta" required>
                        <button type="submit" class="btn-grandao">ENTRAR</button>
                    </form>
                    
                    <p style="margin-top: 15px; cursor: pointer; color: #0097A7; font-weight: bold;" onclick="alternarForms()">
                        Ainda não tem conta? Crie aqui!
                    </p>
                </div>

                <!-- FORMULÁRIO DE CADASTRO (Para novos usuários) -->
                <div id="form-cadastro-box" style="display: none;">
                    <h2>Crie sua conta mágica!</h2>
                    <p>Preencha para começar a aprender:</p>
                    <br>
                    <!-- Envia para cadastro.php -->
                    <form action="cadastro.php" method="POST" class="form-login">
                        <input type="text" name="nome" placeholder="Seu nome" required>
                        <input type="email" name="email" placeholder="Email do responsável" required>
                        <input type="password" name="senha" placeholder="Crie uma senha" required>
                        <button type="submit" class="btn-grandao" style="background-color: #3ECCCC;">CADASTRAR</button>
                    </form>
                    
                    <p style="margin-top: 15px; cursor: pointer; color: #0097A7; font-weight: bold;" onclick="alternarForms()">
                        Já tem conta? Voltar para Login
                    </p>
                </div>

            </div>
        </section>

        <!-- PÁGINA EXPLICAÇÕES -->
        <section id="explicacoes" class="pagina">
            <img src="img/num2.png" class="img-fixa esquerda" alt="" style="opacity: 0;">
            <img src="img/num3.png" class="img-fixa direita" alt="" style="opacity: 0;">
            <h2>Vamos aprender os Símbolos Mágicos?</h2>
            <p>Clique em um símbolo para descobrir o que ele faz!</p>
            
            <div class="grid-simbolos">
    
                <!-- ADIÇÃO -->
                <div class="card-simbolo" onclick="mostrarExplicacao('+')">
                    <img src="img/mais.png" class="img-simbolo" alt="">
                    <p>Adição</p>
                </div>

                <!-- SUBTRAÇÃO -->
                <div class="card-simbolo" onclick="mostrarExplicacao('-')">
                    <img src="img/menos.png" class="img-simbolo" alt="">
                    <p>Subtração</p>
                </div>

                <!-- MULTIPLICAÇÃO -->
                <div class="card-simbolo" onclick="mostrarExplicacao('x')">
                    <img src="img/multiplicacao.png" class="img-simbolo" alt="">
                    <p>Multiplicação</p>
                </div>

                <!-- DIVISÃO -->
                <div class="card-simbolo" onclick="mostrarExplicacao('/')">
                    <img src="img/divisao.png" class="img-simbolo" alt="">
                    <p>Divisão</p>
                </div>

            </div>

            <div id="box-explicacao" class="explicacao-texto">
                <h3 id="titulo-explicacao"></h3>
                <p id="texto-explicacao"></p>
                <br>
                <strong>Exemplo:</strong>
                <p id="exemplo-explicacao"></p>
            </div>
        </section>

        
        <!-- PÁGINA ATIVIDADES -->
        <section id="atividades" class="pagina">
            <img src="img/num4.png" class="img-fixa esquerda" alt="" style="opacity: 0;">
            <img src="img/num5.png" class="img-fixa direita" alt="" style="opacity: 0;">
            
            <div id="intro-atividades" style="text-align: center; padding: 40px;">
                <h2>Grande Jornada do Aprendizado!</h2>
                <p>Você tem 100 desafios pela frente. Vamos lá?</p>
                <div style="font-size: 4rem; cursor: pointer; color: #29B6F6;" onclick="iniciarJornada()">➜</div>
            </div>

            <div id="palco-questao" style="display: none;">
                <div class="container-questao">
                    
                    <!-- Imagem da Pergunta -->
                    <img id="img-enunciado" src="" alt="" class="imagem-questao">

                    <!-- Texto de segurança (caso a imagem falhe) -->
                    <p id="enunciado-questao" class="texto-questao" style="display: none;">Carregando...</p>

                    <!-- Botões de Resposta -->
                    <div id="botoes-resposta" class="opcoes-resposta"></div>

                    <!-- Seta Próximo -->
                    <div id="seta-next" class="seta-proxima" onclick="proximaQuestao()">➜</div>
                </div>
            </div>

        </section>

        <!-- PÁGINA TESTE -->
        <section id="teste" class="pagina">
            <img src="img/num6.png" class="img-fixa esquerda" alt="" style="opacity: 0;">
            <img src="img/num7.png" class="img-fixa direita" alt="" style="opacity: 0;">
            <div id="menu-teste">
                <h2>Teste de Velocidade! ⚡</h2>
                <p>Descubra o número que falta antes que o tempo acabe.</p>
                <button class="btn-grandao" onclick="iniciarJogoRapido()">JOGAR</button>
                <div class="placar-recorde">
                    <p> Seu Recorde: <span id="recorde-maximo">0</span> Acertos</p>
                </div>
            </div>

            <div id="jogo-ativo" style="display: none;">
                <div class="timer-barra"><div id="barra-tempo" class="timer-fill"></div></div>
                <div class="conta-jogo" id="conta-na-tela">...</div>
                <div class="opcoes-resposta" id="opcoes-jogo"></div>
            </div>
        </section>

        <!-- PÁGINA PROVA -->
        <section id="prova" class="pagina">
            <img src="img/num8.png" class="img-fixa esquerda" alt="" style="opacity: 0;">
            <img src="img/num9.png" class="img-fixa direita" alt="" style="opacity: 0;">
            <h2>Sala de Provas 📝</h2>
            <p>Prove que você é um mestre da matemática! Acerte 7 de 10 para ganhar uma estrela.</p>
            <br>
            <div class="lista-provas" id="container-provas">
            </div>
            
            <!-- Area da prova ativa -->
            <div id="area-prova-execucao" style="display: none; margin-top: 20px; border-top: 2px solid #ccc; padding-top:20px;">
                <h3>Prova em andamento: Questão <span id="prova-q-num">1</span>/10</h3>
                <p id="prova-enunciado" style="font-size: 1.3rem; margin: 20px 0;"></p>
                <div id="prova-opcoes" class="opcoes-resposta"></div>
            </div>
        </section>

        <!-- PÁGINA USUÁRIO -->
        <section id="usuario" class="pagina">
            <img src="img/estrela.png" class="img-fixa esquerda" alt="" style="opacity: 0;">
            <img src="img/trofeu.png" class="img-fixa direita" alt="" style="opacity: 0;">
            <div class="perfil-usuario">
                <div class="foto-perfil">👤</div>
                <h2 id="nome-usuario-display">Visitante</h2>
                <p id="email-usuario-display">...</p>
                
                <h3>Minhas Estrelas:</h3>
                <div class="estrelas-container" id="painel-estrelas">
                    <!-- Estrelas aparecem aqui -->
                </div>

                <p>Progresso nas atividades: <span id="progresso-txt">0</span>/100</p>
                
                <!-- O RECORDE AQUI TAMBÉM -->
                <p>Recorde no Jogo: <span id="recorde-maximo-user">0</span></p>
                
                <br><br>
                
                <!-- Botão de SAIR  -->
                <button style="background: #ef5350; color: white; border: none; padding: 10px; border-radius: 5px;" onclick="sairDaConta()">Sair da Conta</button>
                
                <button style="background: #444; color: white; border: none; padding: 10px; border-radius: 5px;" onclick="excluirConta()">
                    Excluir Tudo
                </button>
            </div>
        </section>

    </main>

    <!-- POPUP -->
    <div class="overlay" id="overlay"></div>
    <div class="mensagem-flutuante" id="popup">
        <h2 id="popup-titulo">Título</h2>
        <p id="popup-msg">Mensagem</p>
        <br>
        <button class="btn-grandao" style="font-size: 1rem; padding: 10px 20px;" onclick="fecharPopup()">OK!</button>
    </div>

    <!-- Aqui a gente chama o nosso script separado -->
    <script src="script.js"></script>
    
    <!-- Pequeno script para trocar os formulários (Visual apenas) -->
    <script>
        function alternarForms() {
            let login = document.getElementById('form-login-box');
            let cadastro = document.getElementById('form-cadastro-box');
            if (login.style.display === 'none') {
                login.style.display = 'block';
                cadastro.style.display = 'none';
            } else {
                login.style.display = 'none';
                cadastro.style.display = 'block';
            }
        }
    </script>

    <!-- Script para trocar entre Login e Cadastro -->
    <script>
        function alternarForms() {
            let login = document.getElementById('form-login-box');
            let cadastro = document.getElementById('form-cadastro-box');
            if (login.style.display === 'none') {
                login.style.display = 'block';
                cadastro.style.display = 'none';
            } else {
                login.style.display = 'none';
                cadastro.style.display = 'block';
            }
        }
    </script>
</body>
</html>