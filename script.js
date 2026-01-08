// Nội dung bức thư
const letterContent = `Thảo à, Nhật Bản lúc này chắc đang lạnh lắm đúng không? Ở Việt Nam, anh vẫn luôn giữ một ngọn lửa ấm áp chờ ngày em trở về. 3.700km không xa nếu chúng ta cùng nhìn về một hướng. Hãy để những tấm hình này nhắc em rằng, dù ở đâu, em vẫn luôn là người đẹp nhất trong mắt anh...`;

// DOM Elements
const loginScreen = document.getElementById('login-screen');
const loadingScreen = document.getElementById('loading-screen');
const envelopeScreen = document.getElementById('envelope-screen');
const letterScreen = document.getElementById('letter-screen');
const nameInput = document.getElementById('name-input');
const loginBtn = document.getElementById('login-btn');
const errorMessage = document.getElementById('error-message');
const envelope = document.getElementById('envelope');
const letterContentDiv = document.getElementById('letter-content');
const backgroundMusic = document.getElementById('background-music');

// Tên đúng (không phân biệt hoa thường)
const correctName = 'Hà Thu Thảo';

// Hàm kiểm tra tên
function checkName(inputName) {
    return inputName.trim().toLowerCase() === correctName.toLowerCase();
}

// Xử lý sự kiện Login
loginBtn.addEventListener('click', handleLogin);
nameInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        handleLogin();
    }
});

function handleLogin() {
    const inputName = nameInput.value.trim();
    
    if (checkName(inputName)) {
        // Đúng tên - chuyển sang màn hình loading
        errorMessage.textContent = '';
        showLoadingScreen();
    } else {
        // Sai tên - hiển thị thông báo lỗi
        errorMessage.textContent = 'Sai rồi nè, thử lại đi công chúa!';
        nameInput.value = '';
        nameInput.focus();
    }
}

// Hiển thị màn hình Loading
function showLoadingScreen() {
    loginScreen.classList.add('fade-out');
    
    setTimeout(() => {
        loginScreen.classList.remove('active');
        loadingScreen.classList.add('active');
        
        // Bắt đầu animation loading từ 0% đến 100%
        startLoadingAnimation();
    }, 800);
}

// Animation loading từ 0% đến 100%
function startLoadingAnimation() {
    const progressFill = document.getElementById('heart-progress-fill');
    const loadingPercentage = document.getElementById('loading-percentage');
    let progress = 0;
    const duration = 2000; // 2 giây
    const interval = 20; // Cập nhật mỗi 20ms
    const increment = (100 / duration) * interval;
    
    const loadingInterval = setInterval(() => {
        progress += increment;
        if (progress >= 100) {
            progress = 100;
            clearInterval(loadingInterval);
            
            // Sau khi loading xong, chuyển sang màn hình phong bì
            setTimeout(() => {
                loadingScreen.classList.add('fade-out');
                setTimeout(() => {
                    loadingScreen.classList.remove('active');
                    showEnvelopeScreen();
                }, 800);
            }, 300);
        }
        
        progressFill.style.width = progress + '%';
        loadingPercentage.textContent = Math.round(progress) + '%';
    }, interval);
}

// Hiển thị màn hình Phong bì
function showEnvelopeScreen() {
    envelopeScreen.classList.add('active');
    
    // Thêm sự kiện click cho phong bì
    envelope.addEventListener('click', openEnvelope);
}

// Mở phong bì
function openEnvelope() {
    // Phát nhạc
    backgroundMusic.play().catch(error => {
        console.log('Không thể phát nhạc tự động:', error);
    });
    
    // Thêm class để mở phong bì
    envelope.classList.add('open');
    
    // Sau khi phong bì mở, chuyển sang màn hình thư
    setTimeout(() => {
        envelopeScreen.classList.add('fade-out');
        setTimeout(() => {
            envelopeScreen.classList.remove('active');
            showLetterScreen();
        }, 800);
    }, 600);
}

// Hiển thị màn hình Thư
function showLetterScreen() {
    letterScreen.classList.add('active');
    
    // Bắt đầu hiệu ứng typewriter
    startTypewriter();
    
    // Hiển thị gallery sau khi thư bắt đầu chạy
    setTimeout(() => {
        showGallery();
    }, 1000);
}

// Hàm Typewriter
function startTypewriter() {
    let i = 0;
    letterContentDiv.innerHTML = '';
    
    function typeWriter() {
        if (i < letterContent.length) {
            letterContentDiv.textContent = letterContent.substring(0, i + 1);
            i++;
            setTimeout(typeWriter, 50);
        } else {
            // Thêm con trỏ nhấp nháy khi hoàn thành
            const cursor = document.createElement('span');
            cursor.className = 'cursor';
            letterContentDiv.appendChild(cursor);
        }
    }
    
    typeWriter();
}

// Hiển thị Gallery với hiệu ứng
function showGallery() {
    const galleryLeft = document.getElementById('gallery-left');
    const galleryRight = document.getElementById('gallery-right');
    
    const photosLeft = galleryLeft ? galleryLeft.querySelectorAll('.photo-frame') : [];
    const photosRight = galleryRight ? galleryRight.querySelectorAll('.photo-frame') : [];
    
    const allPhotos = [...photosLeft, ...photosRight];
    
    allPhotos.forEach((photo, index) => {
        photo.style.opacity = '0';
        photo.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            photo.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            photo.style.opacity = '1';
            photo.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Xử lý lỗi ảnh không tìm thấy
function setupImageErrorHandling() {
    document.querySelectorAll('.polaroid-photo').forEach(img => {
        img.addEventListener('error', function() {
            this.style.display = 'none';
            const frame = this.closest('.photo-frame');
            if (frame) {
                frame.style.display = 'none';
            }
        });
    });
}

// Tạo hiệu ứng Sparkles
function createSparkles() {
    const sparklesContainer = document.getElementById('sparkles-container');
    const numSparkles = 50;
    
    for (let i = 0; i < numSparkles; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDelay = Math.random() * 4 + 's';
        sparkle.style.animationDuration = (Math.random() * 3 + 2) + 's';
        sparklesContainer.appendChild(sparkle);
    }
}

// Tạo hiệu ứng Floating Hearts
function createFloatingHearts() {
    const heartsContainer = document.getElementById('floating-hearts');
    const numHearts = 15;
    
    for (let i = 0; i < numHearts; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = '💖';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 8 + 's';
        heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
        heartsContainer.appendChild(heart);
    }
}

// Tạo Light Rays
function createLightRays() {
    const partyBackground = document.querySelector('.party-background');
    if (!partyBackground) return;
    
    const numRays = 8;
    
    for (let i = 0; i < numRays; i++) {
        const ray = document.createElement('div');
        ray.className = 'light-ray';
        ray.style.top = Math.random() * 30 + '%';
        ray.style.left = Math.random() * 100 + '%';
        ray.style.animationDelay = Math.random() * 4 + 's';
        ray.style.animationDuration = (Math.random() * 2 + 3) + 's';
        partyBackground.appendChild(ray);
    }
}

// Tạo Glowing Orbs
function createGlowingOrbs() {
    const partyBackground = document.querySelector('.party-background');
    if (!partyBackground) return;
    
    const numOrbs = 6;
    
    for (let i = 0; i < numOrbs; i++) {
        const orb = document.createElement('div');
        orb.className = 'glowing-orb';
        orb.style.top = Math.random() * 100 + '%';
        orb.style.left = Math.random() * 100 + '%';
        orb.style.animationDelay = Math.random() * 6 + 's';
        orb.style.animationDuration = (Math.random() * 3 + 5) + 's';
        partyBackground.appendChild(orb);
    }
}

// Focus vào input khi trang load
window.addEventListener('load', () => {
    nameInput.focus();
    createSparkles();
    createFloatingHearts();
    createLightRays();
    createGlowingOrbs();
    setupImageErrorHandling();
});

