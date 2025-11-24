// Translation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Sample translations for demonstration
    const translations = {
        'en-hi': 'नमस्ते! आप आज कैसे हैं? यह हमारी वीडियो अनुवाद सेवा का प्रदर्शन है।',
        'en-ur': 'ہیلو! آپ آج کیسے ہیں؟ یہ ہماری ویڈیو ترجمہ سروس کا مظاہرہ ہے۔',
        'en-es': '¡Hola! ¿Cómo estás hoy? Esta es una demostración de nuestro servicio de traducción de video.',
        'en-fr': 'Bonjour! Comment allez-vous aujourd\'hui? Ceci est una démonstration de notre service de traduction vidéo.',
        'en-de': 'Hallo! Wie geht es dir heute? Dies ist eine Demonstration unseres Video-Übersetzungsdienstes.',
        'hi-en': 'Hello! How are you today? This is a demonstration of our video translation service.',
        'ur-en': 'Hello! How are you today? This is a demonstration of our video translation service.',
        'es-en': 'Hello! How are you today? This is a demonstration of our video translation service.',
        'fr-en': 'Hello! How are you today? This is a demonstration of our video translation service.',
        'de-en': 'Hello! How are you today? This is a demonstration of our video translation service.',
        'hi-ur': 'ہیلو! آپ آج کیسے ہیں؟ یہ ہماری ویڈیو ترجمہ سروس کا مظاہرہ ہے۔',
        'ur-hi': 'नमस्ते! आप आज कैसे हैं? यह हमारी वीडियो अनुवाद सेवा का प्रदर्शन है।',
        'es-fr': 'Bonjour! Comment allez-vous aujourd\'hui? Ceci est une démonstration de notre service de traduction vidéo.',
        'fr-es': '¡Hola! ¿Cómo estás hoy? Esta es una demostración de nuestro servicio de traducción de video.'
    };

    // DOM Elements
    const sourceLang = document.getElementById('source-lang');
    const targetLang = document.getElementById('target-lang');
    const inputText = document.getElementById('input-text');
    const outputText = document.getElementById('output-text');
    const translateBtn = document.getElementById('translate-btn');
    const swapBtn = document.getElementById('swap-languages');
    const speakInputBtn = document.getElementById('speak-input');
    const speakOutputBtn = document.getElementById('speak-output');
    const clearTextBtn = document.getElementById('clear-text');
    const browseBtn = document.getElementById('browse-btn');
    const videoFile = document.getElementById('video-file');
    const uploadArea = document.getElementById('upload-area');
    const videoPreview = document.getElementById('video-preview');
    const previewPlayer = document.getElementById('preview-player');
    const translateVideoBtn = document.getElementById('translate-video-btn');
    const downloadVideoBtn = document.getElementById('download-video-btn');
    const ttsInput = document.getElementById('tts-input');
    const speakTtsBtn = document.getElementById('speak-tts');
    const stopTtsBtn = document.getElementById('stop-tts');
    const voiceSelect = document.getElementById('voice-select');
    const speedSelect = document.getElementById('speed-select');
    const videoSourceLang = document.getElementById('video-source-lang');
    const videoTargetLang = document.getElementById('video-target-lang');
    const progressContainer = document.getElementById('progress-container');
    const progressBar = document.getElementById('progress-bar');

    // Translation function
    function translateText() {
        const source = sourceLang.value;
        const target = targetLang.value;
        const text = inputText.value.trim();
        
        if (!text) {
            outputText.value = 'Please enter some text to translate.';
            return;
        }
        
        // In a real app, this would be an API call
        // For demo, we use our sample translations
        const translationKey = `${source}-${target}`;
        
        if (translations[translationKey]) {
            outputText.value = translations[translationKey];
        } else {
            outputText.value = 'Translation not available for this language pair in demo.';
        }
    }

    // Swap languages
    function swapLanguages() {
        const temp = sourceLang.value;
        sourceLang.value = targetLang.value;
        targetLang.value = temp;
        
        // Also swap text if there's content
        if (inputText.value && outputText.value) {
            const tempText = inputText.value;
            inputText.value = outputText.value;
            outputText.value = tempText;
        }
    }

    // Text-to-speech function
    function speakText(text, lang, rate = 1) {
        if ('speechSynthesis' in window) {
            // Stop any ongoing speech
            window.speechSynthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = lang;
            utterance.rate = rate;
            
            window.speechSynthesis.speak(utterance);
        } else {
            alert('Text-to-speech is not supported in your browser.');
        }
    }

    // Stop speech
    function stopSpeech() {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
    }

    // Simulate video translation process
    function translateVideo() {
        const sourceLang = videoSourceLang.value;
        const targetLang = videoTargetLang.value;
        
        if (!previewPlayer.src) {
            alert('Please upload a video first.');
            return;
        }
        
        // Show progress bar
        progressContainer.style.display = 'block';
        progressBar.style.width = '0%';
        
        // Simulate progress
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 10;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                
                // Show download button after completion
                downloadVideoBtn.style.display = 'inline-block';
                
                alert(`Video translation complete! From ${getLanguageName(sourceLang)} to ${getLanguageName(targetLang)}.`);
            }
            progressBar.style.width = `${progress}%`;
        }, 300);
    }

    // Get language name from code
    function getLanguageName(code) {
        const languages = {
            'en': 'English',
            'hi': 'Hindi',
            'ur': 'Urdu',
            'es': 'Spanish',
            'fr': 'French',
            'de': 'German',
            'ar': 'Arabic',
            'zh': 'Chinese',
            'ja': 'Japanese',
            'auto': 'Auto Detect'
        };
        return languages[code] || code;
    }

    // Event Listeners
    translateBtn.addEventListener('click', translateText);
    
    swapBtn.addEventListener('click', swapLanguages);
    
    speakInputBtn.addEventListener('click', function() {
        const text = inputText.value.trim();
        if (text) {
            const lang = sourceLang.value === 'en' ? 'en-US' : 
                         sourceLang.value === 'hi' ? 'hi-IN' : 
                         sourceLang.value === 'ur' ? 'ur-PK' : 'en-US';
            speakText(text, lang);
        }
    });
    
    speakOutputBtn.addEventListener('click', function() {
        const text = outputText.value.trim();
        if (text) {
            const lang = targetLang.value === 'en' ? 'en-US' : 
                         targetLang.value === 'hi' ? 'hi-IN' : 
                         targetLang.value === 'ur' ? 'ur-PK' : 'en-US';
            speakText(text, lang);
        }
    });
    
    clearTextBtn.addEventListener('click', function() {
        inputText.value = '';
        outputText.value = '';
    });
    
    // Video upload functionality
    browseBtn.addEventListener('click', function() {
        videoFile.click();
    });
    
    uploadArea.addEventListener('click', function() {
        videoFile.click();
    });
    
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        uploadArea.style.backgroundColor = '#f0f0f0';
    });
    
    uploadArea.addEventListener('dragleave', function() {
        uploadArea.style.backgroundColor = '';
    });
    
    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        uploadArea.style.backgroundColor = '';
        
        if (e.dataTransfer.files.length) {
            handleVideoFile(e.dataTransfer.files[0]);
        }
    });
    
    videoFile.addEventListener('change', function() {
        if (videoFile.files.length) {
            handleVideoFile(videoFile.files[0]);
        }
    });
    
    function handleVideoFile(file) {
        if (file.type.startsWith('video/')) {
            const url = URL.createObjectURL(file);
            previewPlayer.src = url;
            videoPreview.style.display = 'block';
            
            // Reset progress and download button
            progressContainer.style.display = 'none';
            downloadVideoBtn.style.display = 'none';
            
            // Scroll to video preview
            videoPreview.scrollIntoView({ behavior: 'smooth' });
        } else {
            alert('Please upload a valid video file.');
        }
    }
    
    translateVideoBtn.addEventListener('click', translateVideo);
    
    downloadVideoBtn.addEventListener('click', function() {
        alert('In a real application, this would download the translated video. For demo purposes, we are simulating this functionality.');
    });
    
    // TTS functionality
    speakTtsBtn.addEventListener('click', function() {
        const text = ttsInput.value.trim();
        if (text) {
            const voice = voiceSelect.value;
            const speed = parseFloat(speedSelect.value);
            speakText(text, voice, speed);
        }
    });
    
    stopTtsBtn.addEventListener('click', stopSpeech);
    
    // Auto-translate when languages change if there's text
    sourceLang.addEventListener('change', function() {
        if (inputText.value.trim()) {
            translateText();
        }
    });
    
    targetLang.addEventListener('change', function() {
        if (inputText.value.trim()) {
            translateText();
        }
    });
    
    // Initialize with a translation
    translateText();
});