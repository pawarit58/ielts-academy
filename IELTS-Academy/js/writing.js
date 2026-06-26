document.addEventListener("DOMContentLoaded", () => {
    console.log("✍️ Writing Track Activated!");

    const essayInput = document.getElementById("essay-input");
    const wordCountNumber = document.getElementById("word-count-number");
    const wordStatus = document.getElementById("word-status");
    const form = document.getElementById("writing-form");
    const submitMsg = document.getElementById("submit-msg");

    // ฟังก์ชันในการนับจำนวนคำคำนวณจากช่องว่าง
    essayInput.addEventListener("input", () => {
        const text = essayInput.value.trim();
        
        // ถ้าไม่มีการพิมพ์เลยให้เป็น 0 คำ เพื่อป้องกันบั๊กบัฟเฟอร์ช่องว่าง
        if (text === "") {
            wordCountNumber.textContent = "0";
            wordStatus.textContent = "⚠️ จำนวนคำยังไม่ครบ (เป้าหมายอย่างน้อย 250 คำ)";
            wordStatus.className = "word-warning";
            return;
        }

        // แยกข้อความด้วยช่องว่าง (รวมถึงการขึ้นบรรทัดใหม่)
        const words = text.split(/\s+/);
        const currentWordCount = words.length;

        // อัปเดตตัวเลขบนหน้าจอ
        wordCountNumber.textContent = currentWordCount;

        // เช็กสถาณะว่าผ่านเกณฑ์ 250 คำหรือยัง
        if (currentWordCount >= 250) {
            wordStatus.textContent = "✅ จำนวนคำครบถ้วนตามเกณฑ์แล้ว!";
            wordStatus.className = "word-success";
        } else {
            wordStatus.textContent = `⚠️ จำนวนคำยังไม่ครบ (ขาดอีก ${250 - currentWordCount} คำ)`;
            wordStatus.className = "word-warning";
        }
    });

    // แจ้งเตือนเมื่อกดส่งบทความ
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        if (essayInput.value.trim() === "") {
            alert("กรุณาพิมพ์เนื้อหาเรียงความของคุณก่อนกดส่งครับ");
            return;
        }

        submitMsg.style.display = "block";
        submitMsg.scrollIntoView({ behavior: "smooth" });
    });
});