const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.post('/calculate', (req, res) => {
    // รับค่าตัวเลข 2 ตัว และเครื่องหมาย (operator)
    const num1 = parseFloat(req.body.num1);
    const num2 = parseFloat(req.body.num2);
    const operator = req.body.operator;

    console.log(`กำลังคำนวณ: ${num1} ${operator} ${num2}`);

    let result = 0;
    let message = "คำนวณสำเร็จ";

    // Logic คำนวณพื้นฐาน
    switch (operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 === 0) {
                return res.json({ error: true, result: "หารด้วย 0 ไม่ได้ครับ!" });
            }
            result = num1 / num2;
            break;
        default:
            return res.status(400).json({ error: true, result: "เครื่องหมายไม่ถูกต้อง" });
    }

    // ส่งผลลัพธ์กลับ
    res.json({
        error: false,
        result: result, // ส่งตัวเลขผลลัพธ์
        summary: `${num1} ${operator} ${num2} = ${result}` // ส่งข้อความสรุปสวยๆ
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`เครื่องคิดเลขพร้อมทำงานที่ http://localhost:${PORT}`);
});