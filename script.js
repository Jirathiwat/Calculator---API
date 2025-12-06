async function startCalculate() {
    const num1 = document.getElementById('num1').value;
    const num2 = document.getElementById('num2').value;
    const operator = document.getElementById('operator').value;
    const btn = document.getElementById('btn-cal');

    // Validation
    if (num1 === "" || num2 === "") {
        alert("ใส่ตัวเลขให้ครบก่อนนะครับ!");
        return;
    }

    // Effect ปุ่ม Loading
    const originalText = btn.innerText;
    btn.innerText = "กำลังคำนวณ...";
    btn.disabled = true;

    try {
        const response = await fetch('http://localhost:3000/calculate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                num1: num1,
                num2: num2,
                operator: operator
            })
        });

        const data = await response.json();

        // แสดงผล
        const resultBox = document.getElementById('result-box');
        resultBox.style.display = 'block';

        if (data.error) {
            document.getElementById('result-value').innerText = "Error";
            document.getElementById('result-summary').innerText = data.result;
            document.getElementById('result-value').style.color = "red";
        } else {
            document.getElementById('result-value').innerText = data.result;
            document.getElementById('result-summary').innerText = data.summary;
            document.getElementById('result-value').style.color = "#2d3436";
        }

    } catch (err) {
        alert("เชื่อมต่อ Server ไม่ได้");
        console.error(err);
    } finally {
        btn.innerText = originalText;
        btn.disabled = false;
    }
}