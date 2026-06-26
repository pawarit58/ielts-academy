document.addEventListener("DOMContentLoaded", () => {
    console.log("🚀 IELTS Academy Pro Dashboard พร้อมใช้งาน!");

    // คลังข้อมูลคำศัพท์ IELTS ระดับสูง (อัปเดตเป็น 10 คำ)
    const vocabData = [
        {
            word: "Abandon",
            pos: "(verb)",
            definition: "ละทิ้ง, ปล่อย, ยกเลิก",
            example: "The company had to abandon the mining project due to high costs."
        },
        {
            word: "Accumulate",
            pos: "(verb)",
            definition: "สะสม, รวบรวม, เพิ่มพูน",
            example: "You can accumulate experience by practicing IELTS mock tests every day."
        },
        {
            word: "Beneficial",
            pos: "(adjective)",
            definition: "เป็นประโยชน์, ให้ผลดี",
            example: "Regular reading practice is highly beneficial for improving your score."
        },
        {
            word: "Compensate",
            pos: "(verb)",
            definition: "ชดเชย, ทดแทน",
            example: "The mining firm will compensate the workers for their overtime shifts."
        },
        {
            word: "Diminish",
            pos: "(verb)",
            definition: "ลดลง, น้อยลง",
            example: "Your anxiety about the IELTS exam will diminish as you practice more."
        },
        {
            word: "Evaluate",
            pos: "(verb)",
            definition: "ประเมินผล, หาค่า",
            example: "The examiner will evaluate your speaking skills based on four criteria."
        },
        {
            word: "Fluctuate",
            pos: "(verb)",
            definition: "ผันผวน, ไม่คงที่, เปลี่ยนแปลงขึ้นๆ ลงๆ",
            example: "The minimum wage rates fluctuate depending on the economic condition."
        },
        {
            word: "Guarantee",
            pos: "(verb / noun)",
            definition: "รับประกัน, สิ่งค้ำประกัน",
            example: "Attending this academy does not guarantee a Band 7.0 without hard work."
        },
        {
            word: "Incorporate",
            pos: "(verb)",
            definition: "รวมเข้าด้วยกัน, ผสมผสาน",
            example: "You should incorporate advanced vocabulary into your IELTS Writing Task 2."
        },
        {
            word: "Justify",
            pos: "(verb)",
            definition: "แสดงเหตุผลรองรับ, พิสูจน์ว่าถูก",
            example: "In your essay, you must justify your opinion with relevant examples."
        }
    ];

    let currentIndex = 0;

    // ดึง Element จาก HTML
    const vocabCard = document.getElementById("vocab-card");
    const wordText = document.getElementById("word-text");
    const partOfSpeech = document.getElementById("part-of-speech");
    const definitionText = document.getElementById("definition-text");
    const exampleText = document.getElementById("example-text");
    const cardCounter = document.getElementById("card-counter");
    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");

    function updateCard() {
        if (!vocabCard) return; // ป้องกันบั๊กถ้าเปิดหน้าอื่น
        vocabCard.classList.remove("flipped");
        
        setTimeout(() => {
            const currentVocab = vocabData[currentIndex];
            wordText.textContent = currentVocab.word;
            partOfSpeech.textContent = currentVocab.pos;
            definitionText.textContent = currentVocab.definition;
            exampleText.textContent = currentVocab.example;
            cardCounter.textContent = `${currentIndex + 1} / ${vocabData.length}`;
        }, 150);
    }

    if (vocabCard) {
        vocabCard.addEventListener("click", () => {
            vocabCard.classList.toggle("flipped");
        });

        nextBtn.addEventListener("click", () => {
            if (currentIndex < vocabData.length - 1) {
                currentIndex++;
            } else {
                currentIndex = 0;
            }
            updateCard();
        });

        prevBtn.addEventListener("click", () => {
            if (currentIndex > 0) {
                currentIndex--;
            } else {
                currentIndex = vocabData.length - 1;
            }
            updateCard();
        });

        updateCard();
    }
});