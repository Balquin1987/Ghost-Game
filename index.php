<?php

declare(strict_types=1);

$action = $_GET['action'] ?? null;
if ($action === null) {
    readfile(__DIR__ . '/index.html');
    exit;
}

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_SLASHES);
    exit;
}

if (!in_array($action, ['load', 'save', 'delete'], true)) {
    respond(404, ['ok' => false, 'error' => 'Unknown save action.']);
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if (($action === 'load' && $method !== 'GET') || ($action !== 'load' && $method !== 'POST')) {
    header('Allow: ' . ($action === 'load' ? 'GET' : 'POST'));
    respond(405, ['ok' => false, 'error' => 'Method not allowed.']);
}

try {
    ini_set('session.use_strict_mode', '1');
    ini_set('session.gc_maxlifetime', '31536000');
    session_set_cookie_params([
        'lifetime' => 31536000,
        'path' => '/',
        'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
        'httponly' => true,
        'samesite' => 'Lax'
    ]);
    session_start();

    $saveDirectory = __DIR__ . '/game-saves';
    if (!is_dir($saveDirectory) && !mkdir($saveDirectory, 0700, true) && !is_dir($saveDirectory)) {
        throw new RuntimeException('Could not create the save directory.');
    }
    $saveFile = $saveDirectory . '/' . hash('sha256', session_id()) . '.json';

    if ($action === 'load') {
        if (!is_file($saveFile)) {
            respond(200, ['ok' => true, 'save' => null]);
        }
        $handle = fopen($saveFile, 'rb');
        if ($handle === false || !flock($handle, LOCK_SH)) {
            throw new RuntimeException('Could not read the save file.');
        }
        $rawSave = stream_get_contents($handle);
        flock($handle, LOCK_UN);
        fclose($handle);
        $saved = is_string($rawSave) ? json_decode($rawSave, true) : null;
        respond(200, ['ok' => true, 'save' => is_array($saved) ? $saved : null]);
    }

    if ($action === 'delete') {
        if (is_file($saveFile)) {
            $handle = fopen($saveFile, 'c');
            if ($handle === false || !flock($handle, LOCK_EX)) {
                throw new RuntimeException('Could not lock the save file.');
            }
            $deleted = unlink($saveFile);
            flock($handle, LOCK_UN);
            fclose($handle);
            if (!$deleted) {
                throw new RuntimeException('Could not delete the save file.');
            }
        }
        respond(200, ['ok' => true]);
    }

    $rawBody = file_get_contents('php://input');
    if ($rawBody === false || strlen($rawBody) > 1000000) {
        respond(413, ['ok' => false, 'error' => 'Save data is too large.']);
    }
    $save = json_decode($rawBody, true);
    if (!is_array($save) || ($save['version'] ?? null) !== 1 || !in_array($save['phase'] ?? null, ['starter', 'adventure'], true)) {
        respond(400, ['ok' => false, 'error' => 'The save data is invalid.']);
    }

    $encodedSave = json_encode($save, JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
    $handle = fopen($saveFile, 'c+');
    if ($handle === false || !flock($handle, LOCK_EX)) {
        throw new RuntimeException('Could not open the save file.');
    }
    rewind($handle);
    if (!ftruncate($handle, 0) || fwrite($handle, $encodedSave) !== strlen($encodedSave) || !fflush($handle)) {
        flock($handle, LOCK_UN);
        fclose($handle);
        throw new RuntimeException('Could not write the save file.');
    }
    flock($handle, LOCK_UN);
    fclose($handle);
    respond(200, ['ok' => true]);
} catch (Throwable $error) {
    error_log('[hearthbound-save] ' . $error->getMessage());
    respond(503, [
        'ok' => false,
        'error' => 'Server file saving is unavailable. Make sure this game is running on a PHP-enabled server with write access to the game-saves folder.'
    ]);
}
