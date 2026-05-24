<?php
session_start();

// перевірка доступу
if (!isset($_SESSION['admin']) || $_SESSION['admin'] !== true) {
    header("Location: login.php");
    exit;
}

// читаємо дані
$reviewsFile = "../data/reviews.json";
$ordersFile = "../data/orders.json";

$reviews = file_exists($reviewsFile)
    ? json_decode(file_get_contents($reviewsFile), true)
    : [];

$orders = file_exists($ordersFile)
    ? json_decode(file_get_contents($ordersFile), true)
    : [];

if (!is_array($reviews)) $reviews = [];
if (!is_array($orders)) $orders = [];
?>

<!DOCTYPE html>
<html lang="uk">
<head>
    <meta charset="UTF-8">
    <title>Admin Dashboard</title>

    <style>
        body {
            font-family: Arial;
            padding: 20px;
            background: #f5f5f5;
        }

        h1 {
            margin-bottom: 10px;
        }

        .top-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
        }

        a.logout {
            padding: 8px 12px;
            background: #ff4d4d;
            color: white;
            text-decoration: none;
            border-radius: 6px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 40px;
            background: white;
        }

        th, td {
            border: 1px solid #ddd;
            padding: 10px;
            text-align: left;
        }

        th {
            background: #ff6f91;
            color: white;
        }

        h2 {
            margin-top: 30px;
        }
    </style>
</head>

<body>

<div class="top-bar">
    <h1>Адмін панель</h1>
    <a class="logout" href="logout.php">Вийти</a>
</div>

<!-- ВІДГУКИ -->
<h2>Відгуки клієнтів</h2>

<table>
    <tr>
        <th>Ім'я</th>
        <th>Коментар</th>
        <th>Дата</th>
    </tr>

    <?php if (count($reviews) > 0): ?>
        <?php foreach ($reviews as $r): ?>
            <tr>
                <td><?= htmlspecialchars($r['name']) ?></td>
                <td><?= htmlspecialchars($r['comment']) ?></td>
                <td><?= $r['date'] ?? '-' ?></td>
            </tr>
        <?php endforeach; ?>
    <?php else: ?>
        <tr>
            <td colspan="3">Відгуків немає</td>
        </tr>
    <?php endif; ?>
</table>

<!-- ЗАМОВЛЕННЯ -->
<h2>Замовлення</h2>

<table>
    <tr>
        <th>Ім'я</th>
        <th>Телефон</th>
        <th>Товари</th>
        <th>Сума</th>
        <th>Коментар</th>
    </tr>

    <?php if (count($orders) > 0): ?>
        <?php foreach ($orders as $o): ?>
            <tr>
                <td><?= htmlspecialchars($o['name']) ?></td>
                <td><?= htmlspecialchars($o['phone']) ?></td>
                <td><?= htmlspecialchars($o['items']) ?></td>
                <td><?= htmlspecialchars($o['total']) ?></td>
                <td><?= htmlspecialchars($o['comment'] ?? '') ?></td>
            </tr>
        <?php endforeach; ?>
    <?php else: ?>
        <tr>
            <td colspan="5">Замовлень немає</td>
        </tr>
    <?php endif; ?>
</table>

</body>
</html>