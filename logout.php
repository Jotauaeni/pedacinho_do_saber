<?php
session_start();

// Destrói todas as variáveis de sessão
$_SESSION = array();

// Se quiser matar o cookie da sessão também (limpeza profunda)
if (ini_get("session.use_cookies")) {
    $params = session_get_cookie_params();
    setcookie(session_name(), '', time() - 42000,
        $params["path"], $params["domain"],
        $params["secure"], $params["httponly"]
    );
}

// Finalmente, destrói a sessão
session_destroy();

// Volta para o início
header("Location: index.php");
exit();
?>