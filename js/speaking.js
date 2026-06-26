document.addEventListener("DOMContentLoaded", () => {
    console.log("🗣️ Speaking Track Activated!");

    const recordBtn = document.getElementById("record-button");
    const statusLabel = document.getElementById("status-label");
    const timerDisplay = document.getElementById("timer-display");
    const audioPlayback = document.getElementById("audio-playback");

    let isRecording = false;
    let seconds = 0;
    let timerInterval = null;

    // ฟังก์ชันช่วยจัดรูปแบบตัวเลขวินาทีให้เป็น 00:00
    function formatTime(sec) {
        const mins = Math.floor(sec / 60).toString().padStart(2, '0');
        const secs = (sec % 60).toString().padStart(2, '0');
        return `${mins}:${secs}`;
    }

    // เมื่อมีการคลิกที่ปุ่มไมค์
    recordBtn.addEventListener("click", () => {
        if (!isRecording) {
            // --- เริ่มต้นการอัดเสียง (จำลอง) ---
            isRecording = true;
            recordBtn.classList.add("recording");
            statusLabel.textContent = "🛑 กำลังอัดเสียง... พูดได้เลยครับ";
            statusLabel.style.color = "#ef4444";
            audioPlayback.style.display = "none"; // ซ่อนตัวเล่นเก่า

            // รีเซ็ตเวลากลับไปเริ่มนับ 1 ใหม่
            seconds = 0;
            timerDisplay.textContent = "00:00";
            
            timerInterval = setInterval(() => {
                seconds++;
                timerDisplay.textContent = formatTime(seconds);
            }, 1000);

        } else {
            // --- กดหยุดการอัดเสียง ---
            isRecording = false;
            recordBtn.classList.remove("recording");
            statusLabel.textContent = "✅ บันทึกเสร็จสิ้น! สามารถลองฟังเสียงด้านล่าง";
            statusLabel.style.color = "#10b981";

            // หยุดตัวนับเวลา
            clearInterval(timerInterval);

            // ใส่ไฟล์เสียงตัวอย่างสากลเพื่อให้ช่อง Audio เล่นจำลองได้เหมือนอัดจริง
            audioPlayback.src = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"; 
            audioPlayback.style.display = "block";
        }
    });
});