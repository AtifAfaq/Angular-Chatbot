# Test Open Router API Key
$apiKey = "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"
$uri = "https://api.deepseek.com/chat/completions"

$headers = @{
    "Authorization" = "Bearer $apiKey"
    "Content-Type" = "application/json"
}

$body = @{
    model = "openrouter-chat"
    messages = @(
        @{
            role = "user"
            content = "Hello, test message"
        }
    )
    max_tokens = 10
} | ConvertTo-Json -Depth 3

Write-Host "Testing API key..." -ForegroundColor Yellow

try {
    $response = Invoke-RestMethod -Uri $uri -Method POST -Headers $headers -Body $body
    Write-Host "✅ API key is valid!" -ForegroundColor Green
    Write-Host "Response: $($response | ConvertTo-Json)" -ForegroundColor Green
} catch {
    Write-Host "❌ API key validation failed" -ForegroundColor Red
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
    if ($_.Exception.Response) {
        $statusCode = $_.Exception.Response.StatusCode
        Write-Host "Status Code: $statusCode" -ForegroundColor Red
    }
}
