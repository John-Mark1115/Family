document.addEventListener('DOMContentLoaded', () => {
    // 獲取所有需要的元素
    const video = document.querySelector('video');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const muteUnmuteBtn = document.getElementById('mute-unmute-btn'); // 新增

    // --- 播放/暫停功能 (不變) ---
    function togglePlayPause() {
        if (video.paused) {
            video.play();
        } else {
            video.pause();
        }
    }

    // ===== 新增：切換靜音功能 =====
    function toggleMuteUnmute() {
        // video.muted 是一個布林值，如果影片是靜音的，它就是 true
        // 我們直接把它反轉過來
        video.muted = !video.muted;
    }
    // =============================


    // --- 監聽事件 ---
    
    // 1. 播放按鈕的點擊事件
    playPauseBtn.addEventListener('click', togglePlayPause);

    // 2. 聲音按鈕的點擊事件
    muteUnmuteBtn.addEventListener('click', toggleMuteUnmute);

    // 3. 監聽影片播放，更新播放按鈕圖示
    video.addEventListener('play', () => {
        playPauseBtn.classList.add('playing');
    });

    // 4. 監聽影片暫停，更新播放按鈕圖示
    video.addEventListener('pause', () => {
        playPauseBtn.classList.remove('playing');
    });

    // ===== 新增：監聽音量變化事件 =====
    // 'volumechange' 事件會在音量改變或靜音狀態改變時觸發
    video.addEventListener('volumechange', () => {
        if (video.muted) {
            // 如果是靜音狀態，移除 .unmuted class
            muteUnmuteBtn.classList.remove('unmuted');
        } else {
            // 如果有聲音，加上 .unmuted class
            muteUnmuteBtn.classList.add('unmuted');
        }
    });
    // ================================


    // --- 初始狀態設定 ---
    // 播放按鈕
    if (!video.paused) {
        playPauseBtn.classList.add('playing');
    }
    // 聲音按鈕
    if (video.muted) {
        muteUnmuteBtn.classList.remove('unmuted');
    } else {
        muteUnmuteBtn.classList.add('unmuted');
    }
});