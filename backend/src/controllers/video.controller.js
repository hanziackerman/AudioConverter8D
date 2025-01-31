const youtubedl = require('youtube-dl-exec');
const ffmpeg = require('fluent-ffmpeg');
const path = require('path');
const fs = require('fs');

const processVideo = async (req, res) => {
    // Ajout des headers CORS
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'POST');
    res.header('Access-Control-Allow-Headers', 'Content-Type');

    try {
        const { videoUrl, fileName } = req.body;
        
        if (!videoUrl) {
            return res.status(400).json({ error: 'URL is required' });
        }

        console.log('Processing URL:', videoUrl);
        
        const tempDir = path.join(__dirname, '..', 'uploads');
        if (!fs.existsSync(tempDir)) {
            fs.mkdirSync(tempDir, { recursive: true });
        }

        // Télécharger l'audio avec youtube-dl
        const tempAudioPath = path.join(tempDir, 'temp-audio.mp3');
        
        console.log('Downloading audio...');
        await youtubedl(videoUrl, {
            extractAudio: true,
            audioFormat: 'mp3',
            audioQuality: 0,
            output: tempAudioPath,
            noCheckCertificates: true,
            noWarnings: true,
            preferFreeFormats: true,
            addHeader: [
                'referer:youtube.com',
                'user-agent:Mozilla/5.0'
            ]
        });

        // Obtenir le titre de la vidéo si aucun nom de fichier n'est fourni
        let finalFileName;
        if (fileName) {
            finalFileName = fileName.replace(/[^a-zA-Z0-9]/g, '_');
        } else {
            const videoInfo = await youtubedl(videoUrl, {
                dumpJson: true,
                noWarnings: true,
                noCheckCertificates: true
            });
            finalFileName = videoInfo.title.replace(/[^a-zA-Z0-9]/g, '_');
        }

        const outputPath = path.join(tempDir, `${finalFileName}_8d.mp3`);
        
        console.log('Creating 8D effect...');

        ffmpeg(tempAudioPath)
            .toFormat('mp3')
            .audioChannels(2)
            .audioFrequency(44100)
            .audioBitrate('320k')
            .audioFilters([
                'apulsator=hz=0.09', // Effet de rotation lent
                'aecho=0.8:0.88:60:0.4', // Légère réverbération
                'equalizer=f=1000:width_type=o:width=2:g=2', // Boost des médiums
                'volume=2' // Augmentation du volume
            ])
            .outputOptions([
                '-q:a 0',
                '-map 0:a'
            ])
            .on('start', () => {
                console.log('Processing started - Creating 8D Audio');
            })
            .on('progress', (progress) => {
                const percent = progress.percent ? progress.percent.toFixed(0) : 0;
                console.log(`Processing: ${percent}%`);
            })
            .on('end', () => {
                console.log('8D Processing completed');
                if (fs.existsSync(tempAudioPath)) {
                    fs.unlinkSync(tempAudioPath);
                }
                
                if (!fs.existsSync(outputPath)) {
                    return res.status(500).json({ error: 'Output file not found' });
                }
                
                res.download(outputPath, `${finalFileName}_8d.mp3`, (err) => {
                    if (fs.existsSync(outputPath)) {
                        fs.unlinkSync(outputPath);
                    }
                });
            })
            .on('error', (err) => {
                console.error('Error during 8D processing:', err);
                if (fs.existsSync(tempAudioPath)) fs.unlinkSync(tempAudioPath);
                if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath);
                res.status(500).json({ error: 'Error processing 8D audio' });
            })
            .save(outputPath);

    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ 
            error: 'Error processing video',
            details: error.message
        });
    }
};

module.exports = {
    processVideo
}; 