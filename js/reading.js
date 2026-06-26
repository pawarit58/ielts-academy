document.addEventListener("DOMContentLoaded", () => {
    console.log("📖 Reading Workspace Ready!");

    const form = document.getElementById("reading-form");
    const resultBox = document.getElementById("reading-result");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let totalScore = 0;
        const questions = document.querySelectorAll(".question-item");

        questions.forEach((item, index) => {
            const qNum = index + 1;
            const correctAnswer = item.getAttribute("data-ans");
            const selectedRadio = item.querySelector(`input[name="rq${qNum}"]:checked`);
            
            // รีเซ็ตการตกแต่งเดิม
            const labels = item.querySelectorAll(".radio-group label");
            labels.forEach(lbl => lbl.className = "");

            if (selectedRadio) {
                const userAnswer = selectedRadio.value;

                if (userAnswer === correctAnswer) {
                    totalScore++;
                    selectedRadio.parentElement.className = "ans-correct";
                } else {
                    selectedRadio.parentElement.className = "ans-wrong";
                    // ไฮไลต์ข้อที่ถูกด้วย
                    const correctRadio = item.querySelector(`input[value="${correctAnswer}"]`);
                    correctRadio.parentElement.className = "ans-correct";
                }
            } else {
                // หากไม่ได้ทำข้อนั้น ให้เฉลยข้อที่ถูกไว้เลย
                const correctRadio = item.querySelector(`input[value="${correctAnswer}"]`);
                correctRadio.parentElement.className = "ans-correct";
            }
        });

        // แสดงผลลัพธ์
        resultBox.innerHTML = `🎉 <strong>ส่งคำตอบเรียบร้อย!</strong> คุณทำได้ <strong>${totalScore} / ${questions.length}</strong> คะแนน`;
        resultBox.style.display = "block";
        resultBox.scrollIntoView({ behavior: "smooth" });
    });
});