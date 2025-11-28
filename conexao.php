<?php

    $servername = "localhost"; //ip ou dominio do server
    $username = "root"; //usuario do banco de dados
    $password = ""; //senha do usuario no banco de dados
    $dbname = "pedacinho_saber";

    //Cria a conexão
    $conn = new mysqli($servername, $username, $password, $dbname);

    //Verificar conexão
    if ($conn->connect_error){
        die("Conexão falhou");
    };



?>