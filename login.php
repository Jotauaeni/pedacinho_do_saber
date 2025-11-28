<?php
session_start();
include("conexao.php");

$email = $_POST['email'];
$senha = $_POST['senha'];

// Verifica no banco
$sql = "SELECT * FROM usuarios WHERE email = '$email' AND senha = '$senha'";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    // SUCESSO
    $usuario = $result->fetch_assoc();
    
    // Salva os dados na memória do servidor
    $_SESSION['id'] = $usuario['id'];
    $_SESSION['nome'] = $usuario['nome'];
    $_SESSION['email'] = $usuario['email'];
    $_SESSION['recorde'] = $usuario['recorde'];
    $_SESSION['estrelas'] = $usuario['estrelas'];
    $_SESSION['questao_atual'] = $usuario['questao_atual'];

    // Redireciona direto para o site
    header("Location: index.php");
} else {
    // ERRO
    echo "<script>alert('Email ou senha incorretos!'); window.location.href='index.php';</script>";
}

$conn->close();
?>