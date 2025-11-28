<?php
session_start();
include("conexao.php");

// Recebe os dados que o JavaScript enviou (formato JSON)
$dados = json_decode(file_get_contents("php://input"), true);

if(isset($_SESSION['id']) && $dados) {
    $id = $_SESSION['id'];
    $recorde = $dados['recorde'];
    $estrelas = $dados['estrelas'];
    $questao = $dados['questaoAtual'];
    
    // Atualiza a sessão do PHP também (para não precisar relogar)
    $_SESSION['recorde'] = $recorde;
    $_SESSION['estrelas'] = $estrelas;
    $_SESSION['questao_atual'] = $questao;

    // MANDA PRO BANCO DE DADOS
    $sql = "UPDATE usuarios SET recorde = '$recorde', estrelas = '$estrelas', questao_atual = '$questao' WHERE id = '$id'";
    
    if($conn->query($sql) === TRUE) {
        echo "Salvo com sucesso!";
    } else {
        echo "Erro ao salvar: " . $conn->error;
    }
}
?>