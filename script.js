
const events = {
    ceremony: new Date('2026-12-20T11:00:00').getTime(),
    reception: new Date('2026-12-20T09:00:00').getTime()
};

let currentEvent = 'ceremony';

function updateCountdown() {
    const weddingDate = events[currentEvent];
    const now = Date.now();
    const gap = Math.max(0, weddingDate - now);

    const days = Math.floor(gap / (1000 * 60 * 60 * 24));
    const hours = Math.floor((gap / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((gap / (1000 * 60)) % 60);
    const seconds = Math.floor((gap / 1000) % 60);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

document.querySelectorAll('.event-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.event-btn').forEach(b => {
            b.classList.remove('active');
        });

        btn.classList.add('active');
        currentEvent = btn.dataset.event;

        updateCountdown();
    });
});

updateCountdown();
setInterval(updateCountdown, 1000);


const audio = document.getElementById('weddingMusic');
const musicToggle = document.getElementById('musicToggle');

// Cập nhật trạng thái nút nhạc
function updateMusicButton() {
    if (!musicToggle || !audio) return;

    musicToggle.querySelector('span').textContent =
        audio.paused ? 'Nhạc: Bật' : 'Nhạc: Tắt';
}

// Xử lý bật/tắt nhạc
if (musicToggle && audio) {
    musicToggle.addEventListener('click', async function (e) {
        e.stopPropagation();

        if (audio.paused) {
            try {
                await audio.play();
            } catch (error) {
                console.error('Không thể phát nhạc:', error);
            }
        } else {
            audio.pause();
        }

        updateMusicButton();
    });

    // Đồng bộ trạng thái nếu audio thay đổi
    audio.addEventListener('play', updateMusicButton);
    audio.addEventListener('pause', updateMusicButton);

    updateMusicButton();
}

// Tự động thử phát nhạc khi tải trang
if (audio) {
    audio.play().catch(() => {
        console.log('Trình duyệt yêu cầu người dùng tương tác để phát nhạc.');
    });
}

document.querySelectorAll('header a').forEach(link => {
    link.addEventListener('click', function (e) {
    e.preventDefault();
    const section = document.querySelector(this.getAttribute('href'));
    window.scrollTo({ top: section.offsetTop - 60, behavior: 'smooth' });
    });
});

const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 150) header.classList.add('visible');
    else header.classList.remove('visible');
});
