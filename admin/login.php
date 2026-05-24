<?php session_start(); ?>

<?php
$error = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $login = $_POST["login"];
    $password = $_POST["password"];

    // 🔐 простий доступ (можеш змінити)
    if ($login === "admin" && $password === "12345") {
        $_SESSION["admin"] = true;
        header("Location: dashboard.php");
        exit;
    } else {
        $error = "Невірний логін або пароль";
    }
}
?>

<form method="POST">
    <h2>Адмін вхід</h2>

    <input type="text" name="login" placeholder="Логін" required>
    <input type="password" name="password" placeholder="Пароль" required>

    <button type="submit">Увійти</button>

    <p style="color:red"><?= $error ?></p>
</form>