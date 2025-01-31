# Vérifier si le script est exécuté en tant qu'administrateur
if (-NOT ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole] "Administrator")) {
    Write-Warning "Ce script nécessite des droits d'administrateur. Veuillez l'exécuter en tant qu'administrateur."
    exit 1
}

# Définir le chemin FFmpeg
$ffmpegPath = "C:\ffmpeg"

# Vérifier si le dossier existe
if (-not (Test-Path $ffmpegPath)) {
    Write-Host "Le dossier $ffmpegPath n'existe pas. Veuillez créer le dossier et y placer les fichiers FFmpeg."
    exit 1
}

# Ajouter au PATH système
$currentPath = [Environment]::GetEnvironmentVariable("Path", "Machine")
if ($currentPath -notlike "*$ffmpegPath*") {
    [Environment]::SetEnvironmentVariable("Path", "$currentPath;$ffmpegPath", "Machine")
    Write-Host "FFmpeg a été ajouté au PATH système."
    Write-Host "Veuillez redémarrer votre terminal PowerShell pour que les changements prennent effet."
} else {
    Write-Host "FFmpeg est déjà dans le PATH système."
}

# Vérifier l'installation
try {
    $ffmpegVersion = & "$ffmpegPath\ffmpeg.exe" -version
    Write-Host "`nFFmpeg est correctement installé :"
    Write-Host $ffmpegVersion
} catch {
    Write-Host "Erreur lors de la vérification de FFmpeg. Veuillez vous assurer que les fichiers sont correctement placés dans $ffmpegPath"
} 