document.addEventListener("DOMContentLoaded", () => {
    console.log("👂 Listening Practice System Ready!");

    const form = document.getElementById("listening-form");
    const resultBox = document.getElementById("result-box");
    const scoreText = document.getElementById("score-text");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // ป้องกันไม่ให้หน้าเว็บรีเฟรชตัวเองตอนกดส่ง

        let score = 0;
        const questions = document.querySelectorAll(".question-block");

        questions.forEach((question, index) => {
            const qNum = index + 1;
            const correctAnswer = question.getAttribute("data-correct");
            // ค้นหาข้อที่ผู้ใช้เลือกตอบมา
            const selectedOption = question.querySelector(`input[name="q${qNum}"]:checked`);
            
            // ดึงป้ายฉลากเลเบล (Label) ทั้งหมดในข้อนี้มาเพื่อรีเซ็ตสีเดิมก่อนตรวจใหม่
            const allLabels = question.querySelectorAll(".options-list label");
            allLabels.forEach(label => {
                label.classList.remove("correct-answer", "wrong-answer");
            });

            if (selectedOption) {
                const userAnswer = selectedOption.value;

                if (userAnswer === correctAnswer) {
                    score++;
                    // ใส่สีเขียวที่คำตอบที่ถูกต้อง
                    selectedOption.parentElement.parentElement.classList.add("correct-answer");
                } else {
                    // ใส่สีแดงที่ข้อที่ตอบผิด
                    selectedOption.parentElement.parentElement.classList.add("wrong-answer");
                    // ไฮไลต์เฉลยข้อที่ถูกให้ผู้ใช้ดูด้วยสีเขียว
                    const correctRadio = question.querySelector(`input[value="${correctAnswer}"]`);
                    correctRadio.parentElement.parentElement.classList.add("correct-answer");
                }
            } else {
                // กรณีผู้ใช้ไม่ได้เลือกตอบข้อนั้นเลย ให้ไฮไลต์เฉลยข้อที่ถูกไว้
                const correctRadio = question.querySelector(`input[value="${correctAnswer}"]`);
                correctRadio.parentElement.parentElement.classList.add("correct-answer");
            }
        });

        // แสดงกล่องคะแนนผลลัพธ์
        scoreText.innerHTML = `🎯 <strong>ตรวจเสร็จสิ้น!</strong> คุณได้คะแนนทั้งหมด <strong>${score} / ${questions.length}</strong> คะแนน`;
        resultBox.style.display = "block";
        
        // เลื่อนหน้าจอลงมาด้านล่างสุดเพื่อให้ผู้ใช้เห็นคะแนนชัดเจน
        resultBox.scrollIntoView({ behavior: 'smooth' });
    });
});