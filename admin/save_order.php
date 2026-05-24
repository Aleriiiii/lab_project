<?php

$data = json_decode(file_get_contents("php://input"), true);

$file = "../data/orders.json";

// якщо файлу нема — створюємо пустий масив
$orders = file_exists($file)
    ? json_decode(file_get_contents($file), true)
    : [];

// додаємо нове замовлення
$orders[] = $data;

// зберігаємо назад
file_put_contents($file, json_encode($orders, JSON_PRETTY_PRINT));

echo "OK";