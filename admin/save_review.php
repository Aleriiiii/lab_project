<?php

$data = json_decode(file_get_contents("php://input"), true);

$file = "../data/reviews.json";

$reviews = file_exists($file)
    ? json_decode(file_get_contents($file), true)
    : [];

$reviews[] = $data;

file_put_contents($file, json_encode($reviews, JSON_PRETTY_PRINT));

echo "OK";