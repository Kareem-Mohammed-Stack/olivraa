Add-Type -AssemblyName System.Drawing

$stagePath = 'c:\Users\zezos\OneDrive\Desktop\orca\Olivraa\assets\orca-collection-stage.png'
$bmp = New-Object System.Drawing.Bitmap($stagePath)

Write-Host "Stage dimensions: $($bmp.Width) x $($bmp.Height)"

# Find white pixels in upper half (Y < bmp.Height * 0.5)
$minX = $bmp.Width
$maxX = 0
$minY = $bmp.Height
$maxY = 0

for ($y = 0; $y -lt [int]($bmp.Height * 0.5); $y++) {
    for ($x = 0; $x -lt $bmp.Width; $x++) {
        $p = $bmp.GetPixel($x, $y)
        # White text has high R, G, B
        if ($p.R -gt 240 -and $p.G -gt 240 -and $p.B -gt 240) {
            if ($x -lt $minX) { $minX = $x }
            if ($x -gt $maxX) { $maxX = $x }
            if ($y -lt $minY) { $minY = $y }
            if ($y -gt $maxY) { $maxY = $y }
        }
    }
}

Write-Host "Logo position in stage: X=$minX..$maxX (Width=$($maxX-$minX+1)), Y=$minY..$maxY (Height=$($maxY-$minY+1))"
Write-Host "CenterX: $(($minX + $maxX) / 2), CenterY: $(($minY + $maxY) / 2)"

$bmp.Dispose()
