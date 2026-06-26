document.addEventListener("DOMContentLoaded", () => {
    console.log("🚀 IELTS Academy Pro Dashboard พร้อมใช้งาน!");

    // อัปเดตปีปัจจุบันที่ Footer
    const yearSpan = document.getElementById("current-year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});