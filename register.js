// แบบฟอร์มตัวอย่างสำหรับฝึก HTML Form (ยังไม่เชื่อมฐานข้อมูลและไม่บันทึกรหัสผ่าน)
const registerForm = document.getElementById('registerForm');
const registerMessage = document.getElementById('registerMessage');
if (registerForm && registerMessage) {
    registerForm.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!registerForm.checkValidity()) { registerForm.reportValidity(); return; }
        const fullname = document.getElementById('fullname').value.trim();
        registerMessage.textContent = 'ส่งแบบฟอร์มตัวอย่างเรียบร้อยแล้ว ขอบคุณคุณ ' + fullname + ' (ระบบนี้ยังไม่ได้สร้างบัญชีจริง)';
    });
    registerForm.addEventListener('reset', function () { registerMessage.textContent = ''; });
}
