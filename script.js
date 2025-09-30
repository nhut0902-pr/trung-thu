// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Background Music Control
let isPlaying = false;
let audioContext;
let backgroundMusic;
let audioElement;
let gainNode;

// Create audio element for MP3 playback
function initAudio() {
    if (!audioElement) {
        // Create audio element
        audioElement = new Audio();
        audioElement.loop = true;
        audioElement.volume = 0.3;
        audioElement.preload = 'auto';
        
        // Set default background music - using your MP3 file
        audioElement.src = 'nhac trung thu.mp3';
        
        // Better error handling
        audioElement.addEventListener('loadstart', () => {
            console.log('Bắt đầu tải nhạc: nhac trung thu.mp3');
            const musicInfo = document.getElementById('musicInfo');
            if (musicInfo) {
                musicInfo.innerHTML = `
                    <div style="color: #2196F3; font-size: 0.7rem;">
                        🔄 Đang tải nhạc...
                    </div>
                `;
            }
        });
        
        audioElement.addEventListener('canplay', () => {
            console.log('Nhạc đã sẵn sàng phát!');
            const musicInfo = document.getElementById('musicInfo');
            if (musicInfo) {
                musicInfo.innerHTML = `
                    <div style="color: #4CAF50; font-size: 0.7rem; line-height: 1.2;">
                        ✅ Sẵn sàng!<br>
                        <span style="color: #666;">nhac trung thu.mp3</span>
                    </div>
                `;
            }
        });
        
        audioElement.addEventListener('error', (e) => {
            console.error('Lỗi tải nhạc:', e);
            console.log('Không thể tải file nhac trung thu.mp3');
            console.log('Đang chuyển sang nhạc dự phòng...');
            
            // Show detailed error message to user
            const musicInfo = document.getElementById('musicInfo');
            if (musicInfo) {
                musicInfo.innerHTML = `
                    <div style="color: #f44336; font-size: 0.7rem; line-height: 1.2;">
                        ❌ Không tìm thấy file:<br>
                        'nhac trung thu.mp3'<br>
                        <span style="color: #ff9800;">Click 🔍 để xem hướng dẫn</span>
                    </div>
                `;
            }
            
            // Show help popup
            setTimeout(() => {
                if (confirm('❌ Không tìm thấy file "nhac trung thu.mp3"\n\n📁 Cách khắc phục:\n1. Đặt file "nhac trung thu.mp3" vào thư mục website\n2. Hoặc click "OK" để upload file nhạc khác\n\nBạn có muốn upload file nhạc khác không?')) {
                    document.getElementById('musicUpload').click();
                }
            }, 2000);
            
            // Try to use fallback melody
            setTimeout(() => {
                if (!audioContext) {
                    try {
                        audioContext = new (window.AudioContext || window.webkitAudioContext)();
                        createBackgroundMusic();
                        console.log('Đã chuyển sang nhạc tạo sẵn');
                        if (musicInfo) {
                            musicInfo.innerHTML = `
                                <div style="color: #ff9800; font-size: 0.7rem; line-height: 1.2;">
                                    🎵 Nhạc dự phòng<br>
                                    <span style="color: #666;">(Đang dùng nhạc tạo sẵn)</span>
                                </div>
                            `;
                        }
                    } catch (err) {
                        console.error('Không thể tạo AudioContext:', err);
                        if (musicInfo) {
                            musicInfo.innerHTML = `
                                <div style="color: #f44336; font-size: 0.7rem; line-height: 1.2;">
                                    ❌ Lỗi âm thanh<br>
                                    <span style="color: #666;">Trình duyệt không hỗ trợ</span>
                                </div>
                            `;
                        }
                    }
                }
            }, 1000);
        });
        
        // Web Audio Context for volume control
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const source = audioContext.createMediaElementSource(audioElement);
            gainNode = audioContext.createGain();
            source.connect(gainNode);
            gainNode.connect(audioContext.destination);
        }
        
        // Handle audio events
        audioElement.addEventListener('ended', () => {
            if (isPlaying) {
                audioElement.play();
            }
        });
        
        audioElement.addEventListener('error', (e) => {
            console.log('Audio error:', e);
            console.log('Could not load audio file, switching to generated melody');
            // Fallback to generated melody
            createBackgroundMusic();
        });
    }
}

// Create a simple traditional melody as fallback
function createTraditionalMelody() {
    // This creates a simple data URL with a short traditional-style melody
    // In a real implementation, you would replace this with your MP3 file path
    return 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmAeEEao4PenUBUMUqTi7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+9dC0SWqzj7r9gHhFGpuL8q2MgETaQ2e+';
}

// Function to load custom MP3 file
function loadCustomMP3(file) {
    if (file && file.type.startsWith('audio/')) {
        const url = URL.createObjectURL(file);
        if (audioElement) {
            // Stop current playback
            audioElement.pause();
            audioElement.currentTime = 0;
            
            // Load new file
            audioElement.src = url;
            audioElement.load();
            
            // Test if file can be played
            audioElement.addEventListener('canplay', () => {
                console.log('File mới đã sẵn sàng:', file.name);
            }, { once: true });
            
            audioElement.addEventListener('error', (e) => {
                console.error('Lỗi tải file mới:', e);
                showMusicMessage('❌ File nhạc không hợp lệ!');
                // Revert to original file
                audioElement.src = 'nhac trung thu.mp3';
                audioElement.load();
            }, { once: true });
        }
        return true;
    }
    return false;
}

// Create original background music as fallback
function createBackgroundMusic() {
    // Create a simple pentatonic melody that sounds traditional
    const notes = [261.63, 293.66, 329.63, 392.00, 440.00]; // C, D, E, G, A (pentatonic scale)
    let currentNote = 0;
    let oscillator;
    let localGainNode;
    
    function playNote() {
        if (!isPlaying || audioElement) return; // Don't play if MP3 is available
        
        oscillator = audioContext.createOscillator();
        localGainNode = audioContext.createGain();
        
        oscillator.connect(localGainNode);
        localGainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(notes[currentNote], audioContext.currentTime);
        oscillator.type = 'sine';
        
        localGainNode.gain.setValueAtTime(0, audioContext.currentTime);
        localGainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.1);
        localGainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 1.5);
        
        currentNote = (currentNote + 1) % notes.length;
        
        if (isPlaying && !audioElement) {
            setTimeout(playNote, 2000 + Math.random() * 1000);
        }
    }
    
    backgroundMusic = { playNote };
}

// Music control event listeners
document.addEventListener('DOMContentLoaded', () => {
    const musicToggle = document.getElementById('musicToggle');
    const volumeSlider = document.getElementById('volumeSlider');
    const musicUpload = document.getElementById('musicUpload');
    const uploadMusicBtn = document.getElementById('uploadMusicBtn');
    const musicInfo = document.getElementById('musicInfo');
    const debugMusicBtn = document.getElementById('debugMusicBtn');
    
    // Debug button to check music status
    debugMusicBtn.addEventListener('click', () => {
        console.log('=== TRẠNG THÁI NHẠC ===');
        console.log('audioElement:', audioElement);
        console.log('audioElement.src:', audioElement ? audioElement.src : 'Chưa tạo');
        console.log('audioElement.readyState:', audioElement ? audioElement.readyState : 'Chưa tạo');
        console.log('audioElement.error:', audioElement ? audioElement.error : 'Chưa tạo');
        console.log('isPlaying:', isPlaying);
        console.log('audioContext:', audioContext);
        console.log('backgroundMusic:', backgroundMusic);
        
        // Show comprehensive help and status
        let status = '🔍 TRẠNG THÁI NHẠC:\n\n';
        
        if (audioElement) {
            const fileName = audioElement.src.split('/').pop();
            status += `📁 File hiện tại: ${fileName}\n`;
            status += `🟢 Trạng thái: ${getReadyStateText(audioElement.readyState)}\n`;
            
            if (audioElement.error) {
                status += `❌ Lỗi: ${audioElement.error.message}\n\n`;
                status += '🛠️ CÁCH KHẮC PHỤC:\n';
                status += '1. Kiểm tra file "nhac trung thu.mp3" có trong thư mục\n';
                status += '2. Đảm bảo file không bị hỏng\n';
                status += '3. Thử upload file nhạc khác\n';
                status += '4. Kiểm tra quyền truy cập file\n';
            } else {
                status += '✅ Lỗi: Không có\n';
            }
        } else {
            status += '❌ Audio element chưa được tạo\n';
        }
        
        status += `\n🎵 Đang phát: ${isPlaying ? 'Có' : 'Không'}\n`;
        status += `\n📝 HƯỚNG DẪN:\n`;
        status += `- Đặt file "nhac trung thu.mp3" cùng thư mục với index.html\n`;
        status += `- Hoặc dùng nút 📁 để upload file khác\n`;
        status += `- Kiểm tra console (F12) để xem chi tiết`;
        
        alert(status);
        
        // Also log file structure help
        console.log('\n📁 CẤU TRÚC THƯ MỤC MUỐN:');
        console.log('trung-thu/');
        console.log('├── index.html');
        console.log('├── nhac trung thu.mp3  ← File này bị thiếu!');
        console.log('├── styles.css');
        console.log('└── script.js');
    });
    
    function getReadyStateText(readyState) {
        switch(readyState) {
            case 0: return 'HAVE_NOTHING - Chưa có dữ liệu';
            case 1: return 'HAVE_METADATA - Có metadata';
            case 2: return 'HAVE_CURRENT_DATA - Có dữ liệu hiện tại';
            case 3: return 'HAVE_FUTURE_DATA - Có dữ liệu tương lai';
            case 4: return 'HAVE_ENOUGH_DATA - Đủ dữ liệu để phát';
            default: return 'Không xác định';
        }
    }
    
    // Upload button click
    uploadMusicBtn.addEventListener('click', () => {
        musicUpload.click();
    });
    
    // File upload handler
    musicUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            if (loadCustomMP3(file)) {
                musicInfo.textContent = file.name.length > 20 ? 
                    file.name.substring(0, 17) + '...' : 
                    file.name;
                musicInfo.title = file.name;
                
                // Show success message
                showMusicMessage('✅ Đã tải nhạc thành công!');
            } else {
                showMusicMessage('❌ Chỉ hỗ trợ file âm thanh!');
            }
        }
    });
    
    function showMusicMessage(message) {
        const originalText = musicInfo.textContent;
        musicInfo.textContent = message;
        musicInfo.style.color = message.includes('✅') ? '#4CAF50' : '#f44336';
        
        setTimeout(() => {
            musicInfo.textContent = originalText;
            musicInfo.style.color = '#666';
        }, 3000);
    }
    
    musicToggle.addEventListener('click', () => {
        initAudio();
        
        if (isPlaying) {
            // Stop music
            isPlaying = false;
            if (audioElement) {
                audioElement.pause();
            }
            musicToggle.classList.remove('playing');
            musicToggle.querySelector('.music-icon').textContent = '🎵';
        } else {
            // Start music
            isPlaying = true;
            musicToggle.classList.add('playing');
            musicToggle.querySelector('.music-icon').textContent = '🎶';
            
            if (audioElement && audioElement.src.includes('nhac trung thu.mp3')) {
                // Try to play MP3 file
                audioElement.play().catch(e => {
                    console.error('Lỗi phát MP3:', e);
                    console.log('Thử phát nhạc dự phòng...');
                    showMusicMessage('❌ MP3 lỗi, dùng nhạc dự phòng');
                    
                    // Fallback to generated music
                    if (!audioContext) {
                        try {
                            audioContext = new (window.AudioContext || window.webkitAudioContext)();
                        } catch (err) {
                            console.error('AudioContext error:', err);
                            showMusicMessage('❌ Trình duyệt không hỗ trợ âm thanh');
                            return;
                        }
                    }
                    
                    createBackgroundMusic();
                    if (backgroundMusic) {
                        backgroundMusic.playNote();
                        const musicInfo = document.getElementById('musicInfo');
                        if (musicInfo) {
                            musicInfo.textContent = 'Nhạc dự phòng';
                            musicInfo.style.color = '#ff9800';
                        }
                    }
                });
            } else if (backgroundMusic) {
                // Play generated music
                backgroundMusic.playNote();
            } else {
                // Initialize generated music
                if (!audioContext) {
                    try {
                        audioContext = new (window.AudioContext || window.webkitAudioContext)();
                    } catch (err) {
                        console.error('AudioContext error:', err);
                        showMusicMessage('❌ Trình duyệt không hỗ trợ âm thanh');
                        return;
                    }
                }
                createBackgroundMusic();
                if (backgroundMusic) {
                    backgroundMusic.playNote();
                }
            }
        }
    });
    
    volumeSlider.addEventListener('input', (e) => {
        const volume = e.target.value / 100;
        
        if (audioElement) {
            audioElement.volume = volume;
        }
        
        if (gainNode) {
            gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
        }
    });
});

// Countdown Timer
function initCountdown() {
    // Set target date for Mid-Autumn Festival 2025 (6 days from now for demo)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 6);
    targetDate.setHours(20, 0, 0, 0); // 8 PM
    
    const countdown = setInterval(() => {
        const now = new Date().getTime();
        const distance = targetDate.getTime() - now;
        
        if (distance < 0) {
            clearInterval(countdown);
            document.getElementById('countdownMessage').innerHTML = '🎉 Trung Thu đã đến! Chúc mừng Tết Trung Thu! 🎉';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
        
        // Update message based on time remaining
        if (days > 3) {
            document.getElementById('countdownMessage').innerHTML = '🌙 Hãy chuẩn bị cho lễ hội trăng rằm!';
        } else if (days > 1) {
            document.getElementById('countdownMessage').innerHTML = '🏮 Trung Thu sắp đến rồi!';
        } else if (days >= 1) {
            document.getElementById('countdownMessage').innerHTML = '🥮 Đã đến lúc chuẩn bị bánh trung thu!';
        } else {
            document.getElementById('countdownMessage').innerHTML = '✨ Trung Thu đã rất gần!';
        }
    }, 1000);
}

// Game: Find Chú Cuội
let gameState = {
    isPlaying: false,
    score: 0,
    timeLeft: 60,
    foundCount: 0,
    targetCount: 10,
    gameTimer: null,
    cuoiTimer: null
};

function initGame() {
    const startBtn = document.getElementById('startGameBtn');
    const resetBtn = document.getElementById('resetGameBtn');
    
    startBtn.addEventListener('click', startGame);
    resetBtn.addEventListener('click', resetGame);
    
    updateGameDisplay();
}

function startGame() {
    gameState.isPlaying = true;
    gameState.score = 0;
    gameState.timeLeft = 60;
    gameState.foundCount = 0;
    
    document.getElementById('startGameBtn').style.display = 'none';
    document.getElementById('resetGameBtn').style.display = 'inline-block';
    document.getElementById('gameMessage').textContent = 'Tìm Chú Cuội khi anh ấy xuất hiện!';
    
    // Start game timer
    gameState.gameTimer = setInterval(() => {
        gameState.timeLeft--;
        updateGameDisplay();
        
        if (gameState.timeLeft <= 0 || gameState.foundCount >= gameState.targetCount) {
            endGame();
        }
    }, 1000);
    
    // Start spawning Cuội
    spawnCuoi();
}

function spawnCuoi() {
    if (!gameState.isPlaying) return;
    
    const gameArea = document.querySelector('.moon-game-surface');
    const cuoi = document.createElement('div');
    cuoi.className = 'cuoi-character';
    cuoi.textContent = '🧙‍♂️';
    
    // Random position within the circular moon
    const angle = Math.random() * 2 * Math.PI;
    const radius = Math.random() * 150; // Keep within moon surface
    const x = 200 + radius * Math.cos(angle) - 25; // Center and adjust for character size
    const y = 200 + radius * Math.sin(angle) - 25;
    
    cuoi.style.left = x + 'px';
    cuoi.style.top = y + 'px';
    
    cuoi.addEventListener('click', () => {
        catchCuoi(cuoi, x + 25, y + 25);
    });
    
    gameArea.appendChild(cuoi);
    
    // Remove Cuội after 2-3 seconds if not clicked
    setTimeout(() => {
        if (cuoi.parentNode) {
            cuoi.remove();
        }
    }, 2000 + Math.random() * 1000);
    
    // Spawn next Cuội
    if (gameState.isPlaying) {
        gameState.cuoiTimer = setTimeout(spawnCuoi, 1500 + Math.random() * 2000);
    }
}

function catchCuoi(cuoiElement, x, y) {
    if (!gameState.isPlaying) return;
    
    gameState.score += 100;
    gameState.foundCount++;
    
    // Visual effects
    createScorePopup(x, y, '+100');
    createParticleExplosion(x, y);
    
    // Remove the clicked Cuội
    cuoiElement.remove();
    
    updateGameDisplay();
    
    // Check win condition
    if (gameState.foundCount >= gameState.targetCount) {
        endGame();
    }
}

function createScorePopup(x, y, text) {
    const popup = document.createElement('div');
    popup.className = 'score-popup';
    popup.textContent = text;
    popup.style.left = x + 'px';
    popup.style.top = y + 'px';
    
    document.querySelector('.moon-game-surface').appendChild(popup);
    
    setTimeout(() => popup.remove(), 1000);
}

function createParticleExplosion(x, y) {
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle-explosion';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        
        const angle = (i / 8) * 2 * Math.PI;
        const distance = 50 + Math.random() * 30;
        particle.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
        particle.style.setProperty('--dy', Math.sin(angle) * distance + 'px');
        
        document.querySelector('.moon-game-surface').appendChild(particle);
        
        setTimeout(() => particle.remove(), 800);
    }
}

function endGame() {
    gameState.isPlaying = false;
    clearInterval(gameState.gameTimer);
    clearTimeout(gameState.cuoiTimer);
    
    // Remove any remaining Cuội
    document.querySelectorAll('.cuoi-character').forEach(cuoi => cuoi.remove());
    
    let message = '';
    if (gameState.foundCount >= gameState.targetCount) {
        message = `🎉 Chúc mừng! Bạn đã tìm thấy Chú Cuội ${gameState.foundCount} lần! Điểm: ${gameState.score}`;
    } else {
        message = `⏰ Hết giờ! Bạn tìm thấy ${gameState.foundCount}/${gameState.targetCount}. Điểm: ${gameState.score}`;
    }
    
    document.getElementById('gameMessage').textContent = message;
}

function resetGame() {
    gameState.isPlaying = false;
    gameState.score = 0;
    gameState.timeLeft = 60;
    gameState.foundCount = 0;
    
    clearInterval(gameState.gameTimer);
    clearTimeout(gameState.cuoiTimer);
    
    // Remove all game elements
    document.querySelectorAll('.cuoi-character, .score-popup, .particle-explosion').forEach(el => el.remove());
    
    document.getElementById('startGameBtn').style.display = 'inline-block';
    document.getElementById('resetGameBtn').style.display = 'none';
    document.getElementById('gameMessage').textContent = 'Nhấn "Bắt đầu chơi" để tìm Chú Cuội trên mặt trăng!';
    
    updateGameDisplay();
}

function updateGameDisplay() {
    document.getElementById('gameScore').textContent = gameState.score;
    document.getElementById('gameTime').textContent = gameState.timeLeft;
    document.getElementById('foundCount').textContent = gameState.foundCount;
}

// Smooth scrolling function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.tradition-card, .gallery-item, .chapter');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add floating animation to lanterns
document.addEventListener('DOMContentLoaded', () => {
    const lanterns = document.querySelectorAll('.lantern');
    
    lanterns.forEach((lantern, index) => {
        lantern.style.animationDelay = `${index * 2}s`;
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (hero && heroContent) {
        const rate = scrolled * -0.5;
        heroContent.style.transform = `translateY(${rate}px)`;
    }
});

// Add festive message on page load
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all features
    initCountdown();
    initGame();
    initCreativeFeatures();
    
    const heroTitle = document.querySelector('.hero-title');
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 150);
        }
    };
    
    // Start typing animation after a short delay
    setTimeout(typeWriter, 1000);
    
    // Welcome message
    setTimeout(() => {
        console.log('%c🌕 Chúc mừng Tết Trung Thu! 🏮', 'color: #f5576c; font-size: 16px; font-weight: bold;');
        console.log('%c🥮 Chúc gia đình sum vầy, hạnh phúc! 🎭', 'color: #667eea; font-size: 14px;');
        console.log('%c🎵 Nhấn vào biểu tượng nhạc để thưởng thức nhạc nền!', 'color: #4CAF50; font-size: 12px;');
        console.log('%c🎮 Thử thách bản thân với trò chơi tìm Chú Cuội!', 'color: #ff9800; font-size: 12px;');
        console.log('');
        console.log('%c👨‍💻 Created by @Nhutcoder', 'color: #f093fb; font-size: 14px; font-weight: bold; text-shadow: 0 0 10px rgba(240, 147, 251, 0.5);');
        console.log('%c✨ Developed with passion for Vietnamese culture ✨', 'color: #764ba2; font-size: 12px; font-style: italic;');
        console.log('');
        console.log('%cWebsite: Trung Thu 2025 - Interactive Mid-Autumn Festival Experience', 'color: #333; font-size: 10px;');
    }, 3000);
});

// Add click effect to tradition cards
document.querySelectorAll('.tradition-card').forEach(card => {
    card.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'translateY(-10px)';
        }, 150);
    });
});

// Add moon phase animation
document.addEventListener('DOMContentLoaded', () => {
    const moonPhases = document.querySelectorAll('.moon-phase');
    let currentPhase = 0;
    
    setInterval(() => {
        moonPhases.forEach((phase, index) => {
            if (index === currentPhase) {
                phase.style.transform = 'scale(1.3)';
                phase.style.opacity = '1';
            } else {
                phase.style.transform = 'scale(1)';
                phase.style.opacity = '0.7';
            }
        });
        
        currentPhase = (currentPhase + 1) % moonPhases.length;
    }, 1000);
});

// Add random star twinkling
document.addEventListener('DOMContentLoaded', () => {
    const stars = document.querySelectorAll('.star');
    
    setInterval(() => {
        const randomStar = stars[Math.floor(Math.random() * stars.length)];
        randomStar.style.animation = 'none';
        setTimeout(() => {
            randomStar.style.animation = 'twinkle 3s ease-in-out infinite';
        }, 100);
    }, 2000);
});

// Add gallery item click effect
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const placeholder = this.querySelector('.image-placeholder');
        const icon = this.querySelector('.placeholder-icon');
        
        // Add sparkle effect
        icon.style.animation = 'none';
        setTimeout(() => {
            icon.style.animation = 'bounce 0.5s ease-in-out';
        }, 100);
        
        // Add ripple effect
        const ripple = document.createElement('div');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.marginLeft = '-10px';
        ripple.style.marginTop = '-10px';
        
        placeholder.style.position = 'relative';
        placeholder.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Create particles periodically
setInterval(createFloatingParticle, 3000);

// Creative Features Implementation
function initCreativeFeatures() {
    initTabs();
    initLanternWishes();
    initECardCreator();
    initColoringPage();
    initPhotoFrame();
}

// Tab System
function initTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-content');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.dataset.tab;
            
            // Remove active class from all tabs and contents
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            tab.classList.add('active');
            document.getElementById(`${targetTab}-tab`).classList.add('active');
        });
    });
}

// Lantern Wishes Feature
function initLanternWishes() {
    const wishInput = document.getElementById('wishInput');
    const addWishBtn = document.getElementById('addWishBtn');
    const randomWishBtn = document.getElementById('randomWishBtn');
    const saveWishBtn = document.getElementById('saveWishBtn');
    const wishDisplay = document.getElementById('wishDisplay');
    const savedWishes = document.getElementById('savedWishes');
    
    const randomWishes = [
        'Chúc gia đình sum vầy, hạnh phúc bên nhau!',
        'Chúc bạn có một mùa Trung Thu tràn đầy niềm vui!',
        'Chúc sức khỏe dồi dào, may mắn đến muôn nơi!',
        'Chúc tình yêu thương luôn bền chặt như ánh trăng!',
        'Chúc công việc hanh thông, tài lộc kéo đến!',
        'Chúc các bé lớn lên thông minh, ngoan ngoãn!',
        'Chúc ông bà sống lâu trăm tuổi, khỏe mạnh!',
        'Chúc Trung Thu vui vẻ, đoàn viên hạnh phúc!'
    ];
    
    let wishes = JSON.parse(localStorage.getItem('trungThuWishes')) || [];
    
    // Display saved wishes
    function displaySavedWishes() {
        savedWishes.innerHTML = '';
        wishes.forEach((wish, index) => {
            const wishElement = document.createElement('div');
            wishElement.className = 'saved-wish';
            wishElement.textContent = wish.length > 30 ? wish.substring(0, 30) + '...' : wish;
            wishElement.addEventListener('click', () => {
                wishDisplay.textContent = wish;
                wishInput.value = wish;
            });
            savedWishes.appendChild(wishElement);
        });
    }
    
    // Add wish to lantern
    addWishBtn.addEventListener('click', () => {
        const wish = wishInput.value.trim();
        if (wish) {
            wishDisplay.textContent = wish;
            if (!wishes.includes(wish)) {
                wishes.push(wish);
                localStorage.setItem('trungThuWishes', JSON.stringify(wishes));
                displaySavedWishes();
            }
        }
    });
    
    // Random wish
    randomWishBtn.addEventListener('click', () => {
        const randomWish = randomWishes[Math.floor(Math.random() * randomWishes.length)];
        wishInput.value = randomWish;
        wishDisplay.textContent = randomWish;
    });
    
    // Save lantern as image
    saveWishBtn.addEventListener('click', () => {
        const lantern = document.querySelector('.lantern-display');
        html2canvas(lantern).then(canvas => {
            const link = document.createElement('a');
            link.download = 'trung-thu-lantern-wish.png';
            link.href = canvas.toDataURL();
            link.click();
        }).catch(() => {
            // Fallback: create simple canvas
            const canvas = document.createElement('canvas');
            canvas.width = 400;
            canvas.height = 300;
            const ctx = canvas.getContext('2d');
            
            // Draw lantern background
            ctx.fillStyle = '#FF6B6B';
            ctx.fillRect(50, 50, 300, 200);
            
            // Draw wish text
            ctx.fillStyle = 'white';
            ctx.font = '16px Arial';
            ctx.textAlign = 'center';
            const lines = wishDisplay.textContent.split('\n');
            lines.forEach((line, i) => {
                ctx.fillText(line, 200, 130 + i * 25);
            });
            
            const link = document.createElement('a');
            link.download = 'trung-thu-lantern-wish.png';
            link.href = canvas.toDataURL();
            link.click();
        });
    });
    
    // Initialize
    displaySavedWishes();
}

// E-Card Creator Feature
function initECardCreator() {
    const titleInput = document.getElementById('titleInput');
    const messageInput = document.getElementById('messageInput');
    const signatureInput = document.getElementById('signatureInput');
    const ecardTitle = document.getElementById('ecardTitle');
    const ecardMessage = document.getElementById('ecardMessage');
    const ecardSignature = document.getElementById('ecardSignature');
    const ecardBg = document.getElementById('ecardBg');
    const bgBtns = document.querySelectorAll('.bg-btn');
    const downloadBtn = document.getElementById('downloadEcardBtn');
    const canvas = document.getElementById('ecardCanvas');
    const ctx = canvas.getContext('2d');
    
    // Update card preview
    function updatePreview() {
        ecardTitle.textContent = titleInput.value;
        ecardMessage.textContent = messageInput.value;
        ecardSignature.textContent = signatureInput.value;
    }
    
    // Event listeners for real-time preview
    titleInput.addEventListener('input', updatePreview);
    messageInput.addEventListener('input', updatePreview);
    signatureInput.addEventListener('input', updatePreview);
    
    // Background selection
    bgBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            bgBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const bgClass = btn.dataset.bg;
            ecardBg.className = `ecard-bg ${bgClass}`;
        });
    });
    
    // Download e-card
    downloadBtn.addEventListener('click', () => {
        const preview = document.getElementById('ecardPreview');
        
        // Set canvas size
        canvas.width = 400;
        canvas.height = 300;
        
        // Get background gradient
        const bgClass = document.querySelector('.bg-btn.active').dataset.bg;
        let gradient;
        
        switch(bgClass) {
            case 'gradient1':
                gradient = ctx.createLinearGradient(0, 0, 400, 300);
                gradient.addColorStop(0, '#667eea');
                gradient.addColorStop(1, '#764ba2');
                break;
            case 'gradient2':
                gradient = ctx.createLinearGradient(0, 0, 400, 300);
                gradient.addColorStop(0, '#f093fb');
                gradient.addColorStop(1, '#f5576c');
                break;
            case 'gradient3':
                gradient = ctx.createLinearGradient(0, 0, 400, 300);
                gradient.addColorStop(0, '#4facfe');
                gradient.addColorStop(1, '#00f2fe');
                break;
            case 'gradient4':
                gradient = ctx.createLinearGradient(0, 0, 400, 300);
                gradient.addColorStop(0, '#ffecd2');
                gradient.addColorStop(1, '#fcb69f');
                break;
        }
        
        // Draw background
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 400, 300);
        
        // Draw decorations
        ctx.font = '30px Arial';
        ctx.fillText('🌕', 320, 50);
        ctx.fillText('🏮', 50, 80);
        ctx.fillText('🥮', 320, 250);
        
        // Draw text
        ctx.fillStyle = bgClass === 'gradient4' ? '#333' : 'white';
        ctx.textAlign = 'center';
        
        // Title
        ctx.font = 'bold 24px Arial';
        ctx.fillText(titleInput.value, 200, 100);
        
        // Message
        ctx.font = '16px Arial';
        const lines = messageInput.value.split('\n');
        lines.forEach((line, i) => {
            ctx.fillText(line, 200, 140 + i * 25);
        });
        
        // Signature
        ctx.font = 'italic 14px Arial';
        ctx.fillText(signatureInput.value, 200, 250);
        
        // Download
        const link = document.createElement('a');
        link.download = 'trung-thu-ecard.png';
        link.href = canvas.toDataURL();
        link.click();
    });
}

// Coloring Page Feature
function initColoringPage() {
    const canvas = document.getElementById('coloringCanvas');
    const ctx = canvas.getContext('2d');
    const colorBtns = document.querySelectorAll('.color-btn');
    const templateBtns = document.querySelectorAll('.template-btn');
    const brushSize = document.getElementById('brushSize');
    const clearBtn = document.getElementById('clearColoringBtn');
    const saveBtn = document.getElementById('saveColoringBtn');
    
    let isDrawing = false;
    let currentColor = '#ff0000';
    let currentTemplate = 'lantern';
    
    // Drawing templates
    const templates = {
        lantern: () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 3;
            
            // Lantern outline
            ctx.beginPath();
            ctx.rect(150, 100, 200, 250);
            ctx.stroke();
            
            // Top cap
            ctx.beginPath();
            ctx.rect(130, 80, 240, 30);
            ctx.stroke();
            
            // Bottom cap
            ctx.beginPath();
            ctx.rect(170, 350, 160, 20);
            ctx.stroke();
            
            // Handle
            ctx.beginPath();
            ctx.rect(240, 50, 20, 40);
            ctx.stroke();
            
            // Decorative lines
            ctx.beginPath();
            ctx.moveTo(150, 150);
            ctx.lineTo(350, 150);
            ctx.moveTo(150, 200);
            ctx.lineTo(350, 200);
            ctx.moveTo(150, 250);
            ctx.lineTo(350, 250);
            ctx.moveTo(150, 300);
            ctx.lineTo(350, 300);
            ctx.stroke();
        },
        
        mooncake: () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 3;
            
            // Main circle
            ctx.beginPath();
            ctx.arc(250, 200, 120, 0, 2 * Math.PI);
            ctx.stroke();
            
            // Inner patterns
            ctx.beginPath();
            ctx.arc(250, 200, 80, 0, 2 * Math.PI);
            ctx.stroke();
            
            ctx.beginPath();
            ctx.arc(250, 200, 40, 0, 2 * Math.PI);
            ctx.stroke();
            
            // Decorative petals
            for (let i = 0; i < 8; i++) {
                const angle = (i * Math.PI) / 4;
                const x = 250 + Math.cos(angle) * 60;
                const y = 200 + Math.sin(angle) * 60;
                ctx.beginPath();
                ctx.arc(x, y, 15, 0, 2 * Math.PI);
                ctx.stroke();
            }
        },
        
        moon: () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 3;
            
            // Moon circle
            ctx.beginPath();
            ctx.arc(250, 200, 150, 0, 2 * Math.PI);
            ctx.stroke();
            
            // Moon craters
            ctx.beginPath();
            ctx.arc(200, 150, 20, 0, 2 * Math.PI);
            ctx.stroke();
            
            ctx.beginPath();
            ctx.arc(300, 180, 15, 0, 2 * Math.PI);
            ctx.stroke();
            
            ctx.beginPath();
            ctx.arc(220, 250, 25, 0, 2 * Math.PI);
            ctx.stroke();
            
            ctx.beginPath();
            ctx.arc(320, 240, 18, 0, 2 * Math.PI);
            ctx.stroke();
            
            // Face (Chú Cuội)
            ctx.beginPath();
            ctx.arc(230, 180, 3, 0, 2 * Math.PI); // Left eye
            ctx.arc(270, 180, 3, 0, 2 * Math.PI); // Right eye
            ctx.stroke();
            
            ctx.beginPath();
            ctx.arc(250, 220, 20, 0, Math.PI); // Smile
            ctx.stroke();
        }
    };
    
    // Initialize with lantern template
    templates[currentTemplate]();
    
    // Color selection
    colorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            colorBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentColor = btn.dataset.color;
        });
    });
    
    // Template selection
    templateBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            templateBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentTemplate = btn.dataset.template;
            templates[currentTemplate]();
        });
    });
    
    // Drawing functionality
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);
    
    // Touch support
    canvas.addEventListener('touchstart', handleTouch);
    canvas.addEventListener('touchmove', handleTouch);
    canvas.addEventListener('touchend', stopDrawing);
    
    function startDrawing(e) {
        isDrawing = true;
        draw(e);
    }
    
    function draw(e) {
        if (!isDrawing) return;
        
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        ctx.lineWidth = brushSize.value;
        ctx.lineCap = 'round';
        ctx.strokeStyle = currentColor;
        
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, y);
    }
    
    function stopDrawing() {
        if (isDrawing) {
            isDrawing = false;
            ctx.beginPath();
        }
    }
    
    function handleTouch(e) {
        e.preventDefault();
        const touch = e.touches[0];
        const mouseEvent = new MouseEvent(e.type === 'touchstart' ? 'mousedown' : 'mousemove', {
            clientX: touch.clientX,
            clientY: touch.clientY
        });
        canvas.dispatchEvent(mouseEvent);
    }
    
    // Clear canvas
    clearBtn.addEventListener('click', () => {
        templates[currentTemplate]();
    });
    
    // Save coloring
    saveBtn.addEventListener('click', () => {
        const link = document.createElement('a');
        link.download = `trung-thu-coloring-${currentTemplate}.png`;
        link.href = canvas.toDataURL();
        link.click();
    });
}

// Photo Frame Feature
function initPhotoFrame() {
    const video = document.getElementById('cameraVideo');
    const canvas = document.getElementById('photoCanvas');
    const ctx = canvas.getContext('2d');
    const startCameraBtn = document.getElementById('startCameraBtn');
    const takePictureBtn = document.getElementById('takePictureBtn');
    const downloadPhotoBtn = document.getElementById('downloadPhotoBtn');
    const capturedPhotos = document.getElementById('capturedPhotos');
    const frameBtns = document.querySelectorAll('.frame-btn');
    const frameOverlay = document.getElementById('frameOverlay');
    
    let stream = null;
    let currentFrame = 'classic';
    let capturedPhotoData = null;
    
    // Frame styles
    const frames = {
        classic: {
            decorations: ['{lantern}', '{moon}', '{cake}', '{sparkle}'],
            text: '🌕 Trung Thu 2025 🌕',
            colors: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4']
        },
        modern: {
            decorations: ['{sparkle}', '{star}', '{sparkle}', '{star}'],
            text: '✨ Mid-Autumn 2025 ✨',
            colors: ['#667eea', '#764ba2', '#f093fb', '#f5576c']
        },
        cute: {
            decorations: ['{heart}', '{smile}', '{kiss}', '{love}'],
            text: '🥰 Happy Trung Thu 🥰',
            colors: ['#FFB6C1', '#FFA07A', '#98FB98', '#87CEEB']
        },
        elegant: {
            decorations: ['{moon}', '{star}', '{moon}', '{star}'],
            text: '🌙 Elegant Trung Thu 🌙',
            colors: ['#2C3E50', '#34495E', '#7F8C8D', '#95A5A6']
        }
    };
    
    // Start camera
    startCameraBtn.addEventListener('click', async () => {
        try {
            stream = await navigator.mediaDevices.getUserMedia({ 
                video: { width: 400, height: 300 }
            });
            video.srcObject = stream;
            video.style.display = 'block';
            canvas.style.display = 'none';
            
            startCameraBtn.textContent = '📹 Camera đang bật';
            startCameraBtn.disabled = true;
            takePictureBtn.disabled = false;
        } catch (err) {
            alert('Không thể truy cập camera. Vui lòng cho phép truy cập camera!');
            console.error('Camera error:', err);
        }
    });
    
    // Frame selection
    frameBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            frameBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFrame = btn.dataset.frame;
            updateFrameOverlay();
        });
    });
    
    function updateFrameOverlay() {
        const frame = frames[currentFrame];
        const decorations = frameOverlay.querySelectorAll('.frame-decoration');
        const frameText = frameOverlay.querySelector('.frame-text');
        
        decorations.forEach((decoration, index) => {
            const emoji = getEmojiForDecoration(frame.decorations[index]);
            decoration.textContent = emoji;
            decoration.style.color = frame.colors[index];
        });
        
        frameText.textContent = frame.text;
    }
    
    function getEmojiForDecoration(decoration) {
        const emojiMap = {
            '{lantern}': '🏮',
            '{moon}': '🌕',
            '{cake}': '🥮',
            '{sparkle}': '✨',
            '{star}': '⭐',
            '{heart}': '❤️',
            '{smile}': '😊',
            '{kiss}': '😘',
            '{love}': '🥰'
        };
        return emojiMap[decoration] || '✨';
    }
    
    // Take picture
    takePictureBtn.addEventListener('click', () => {
        canvas.width = 400;
        canvas.height = 300;
        
        // Draw video frame
        ctx.drawImage(video, 0, 0, 400, 300);
        
        // Draw frame overlay
        drawFrameOnCanvas();
        
        // Hide video, show canvas
        video.style.display = 'none';
        canvas.style.display = 'block';
        
        // Store photo data
        capturedPhotoData = canvas.toDataURL();
        
        // Enable download button
        downloadPhotoBtn.disabled = false;
        
        // Add to gallery
        addToPhotoGallery();
        
        // Reset for next photo
        setTimeout(() => {
            video.style.display = 'block';
            canvas.style.display = 'none';
        }, 2000);
    });
    
    function drawFrameOnCanvas() {
        const frame = frames[currentFrame];
        
        // Draw decorations
        ctx.font = '30px Arial';
        const decorations = [
            { emoji: getEmojiForDecoration(frame.decorations[0]), x: 20, y: 40 },
            { emoji: getEmojiForDecoration(frame.decorations[1]), x: 350, y: 40 },
            { emoji: getEmojiForDecoration(frame.decorations[2]), x: 20, y: 280 },
            { emoji: getEmojiForDecoration(frame.decorations[3]), x: 350, y: 280 }
        ];
        
        decorations.forEach(decoration => {
            ctx.fillText(decoration.emoji, decoration.x, decoration.y);
        });
        
        // Draw frame text
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(50, 270, 300, 25);
        
        ctx.fillStyle = 'white';
        ctx.font = '16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(frame.text, 200, 287);
    }
    
    function addToPhotoGallery() {
        const img = document.createElement('img');
        img.src = capturedPhotoData;
        img.className = 'captured-photo';
        img.addEventListener('click', () => {
            // Show full size image
            const newWindow = window.open();
            newWindow.document.write(`<img src="${capturedPhotoData}" style="max-width:100%; max-height:100%;">`);
        });
        capturedPhotos.appendChild(img);
    }
    
    // Download photo
    downloadPhotoBtn.addEventListener('click', () => {
        if (capturedPhotoData) {
            const link = document.createElement('a');
            link.download = `trung-thu-photo-${currentFrame}-${Date.now()}.png`;
            link.href = capturedPhotoData;
            link.click();
        }
    });
    
    // Initialize frame overlay
    updateFrameOverlay();
}