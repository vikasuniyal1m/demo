<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$recordsFile = __DIR__ . '/../nzeta/data/records.json';

function ensureDataFile($file) {
    $dir = dirname($file);
    if (!is_dir($dir)) mkdir($dir, 0755, true);
    if (!file_exists($file)) file_put_contents($file, '[]');
}

function readRecords($file) {
    ensureDataFile($file);
    $raw = @file_get_contents($file);
    if (!$raw) return [];
    $list = json_decode($raw, true);
    return is_array($list) ? $list : [];
}

function writeRecords($file, $list) {
    ensureDataFile($file);
    file_put_contents($file, json_encode($list, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);
    return $list;
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    echo json_encode(['records' => readRecords($recordsFile)]);
    exit;
}

if ($method === 'PUT' || $method === 'POST') {
    $input = file_get_contents('php://input');
    $body = json_decode($input, true);
    if (!is_array($body) || !isset($body['records']) || !is_array($body['records'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Expected { records: [] }']);
        exit;
    }
    $list = $body['records'];
    foreach ($list as &$r) {
        if (!isset($r['id']) || !$r['id']) {
            $r['id'] = 'r' . time() . mt_rand(1000, 9999);
        }
        $r['updatedAt'] = date('c');
    }
    writeRecords($recordsFile, $list);
    echo json_encode(['ok' => true, 'count' => count($list), 'records' => $list]);
    exit;
}

http_response_code(405);
echo json_encode(['error' => 'Method not allowed']);
