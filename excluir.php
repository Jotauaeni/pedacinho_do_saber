<?php
session_start();
include("conexao.php");

// Verifica se tem alguém logado para excluir
if(isset($_SESSION['id'])) {
    $id = $_SESSION['id'];
    
    // COMANDO PERIGOSO: Deleta o usuário do banco
    $sql = "DELETE FROM usuarios WHERE id = $id";
    
    if ($conn->query($sql) === TRUE) {
        // Se deletou, destroi a sessão e limpa tudo
        session_destroy();
        echo "<script>
                alert('Sua conta foi excluída com sucesso. Sentiremos saudades!'); 
                window.location.href='index.php';
              </script>";
    } else {
        echo "Erro ao excluir: " . $conn->error;
    }
} else {
    // Se não tiver logado, só volta
    header("Location: index.php");
}

$conn->close();
?>