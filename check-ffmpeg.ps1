try {
    $ffmpegVersion = ffmpeg -version
    Write-Host "FFmpeg est installé :"
    Write-Host $ffmpegVersion
} catch {
    Write-Host "FFmpeg n'est pas installé ou n'est pas dans le PATH."
    Write-Host "Veuillez installer FFmpeg depuis : https://www.ffmpeg.org/download.html"
    Write-Host "Ou utilisez chocolatey : choco install ffmpeg"
    exit 1
} 