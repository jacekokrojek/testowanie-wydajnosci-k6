# Wczytaj dane z pliku i zparsuj jako JSON
$data = Get-Content -Raw -Path "keycloak-results.json" | ConvertFrom-Json

# Przefiltruj dane zgodnie z warunkami i wybierz pole .data.value
$values = $data | Where-Object {
    $_.type -eq "Point" -and
    $_.metric -eq "http_req_duration" -and
    $_.data.tags.name
} | ForEach-Object {
    $_.data.value
}

# Oblicz średnią
$average = ($values | Measure-Object -Average).Average
$average
