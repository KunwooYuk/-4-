param([string]$Pptx, [string]$OutDir)
New-Item -ItemType Directory -Force $OutDir | Out-Null
Get-ChildItem $OutDir -Filter *.png | Remove-Item -Force
$app = New-Object -ComObject PowerPoint.Application
$p = $app.Presentations.Open($Pptx, $true, $false, $false)
$i = 1
foreach ($sl in $p.Slides) { $sl.Export((Join-Path $OutDir ("slide-$i.png")), "PNG", 1600, 900); $i++ }
$p.Close()
$app.Quit()
Get-ChildItem $OutDir -Filter *.png | ForEach-Object { $_.FullName }
