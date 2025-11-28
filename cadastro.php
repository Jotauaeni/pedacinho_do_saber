<?php
include("conexao.php");

$nome = $_POST['nome'];
$email = $_POST['email'];
$senha = $_POST['senha'];

// 1. Verifica se o email já existe
$sql_verifica = "SELECT id FROM usuarios WHERE email = '$email'";
$retorno = $conn->query($sql_verifica);

if ($retorno->num_rows > 0) {
    // Se já existe, avisa e volta
    echo "<script>alert('Esse email já existe! Tente outro.'); window.history.back();</script>";
} else {
    // 2. Se não existe, salva no banco
    $sql = "INSERT INTO usuarios (nome, email, senha) VALUES ('$nome', '$email', '$senha')";

    if ($conn->query($sql) === TRUE) {
        // SUCESSO! Redireciona para a página principal (index.php)
        echo "<script>
                alert('Cadastro realizado com sucesso! Agora faça login.');
                window.location.href = 'index.php';
              </script>";
    } else {
        echo "Erro no banco de dados: " . $conn->error;
    }
}

$conn->close();
?>