// ✅ دالة لفحص صيغة الإيميل
function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

// ✅ التحقق من صفحة login
document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.querySelector(".form");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value.trim();

      if (username === "" || password === "") {
        alert("من فضلك املأ كل الحقول!");
      } else {
        alert("تم تسجيل الدخول بنجاح ✅");
        window.location.href = "home page.html";
      }
    });
  }

  // ✅ التحقق من صفحة signup
  const signupForm = document.querySelector(".signup-form");
  if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const inputs = signupForm.querySelectorAll("input[required]");
      let allFilled = true;

      inputs.forEach(input => {
        if (input.value.trim() === "") {
          allFilled = false;
        }
      });

      const email = inputs[4].value.trim();  
      const password = inputs[5].value.trim(); 
      const confirmPassword = inputs[6].value.trim(); 

      if (!allFilled) {
        alert("رجاءً املأ كل الحقول!");
      } else if (!isValidEmail(email)) {
        alert("من فضلك أدخل بريد إلكتروني صحيح (مثل: name@example.com)");
      } else if (password !== confirmPassword) {
        alert("كلمة المرور وتأكيدها غير متطابقين!");
      } else {
        alert("تم إنشاء الحساب بنجاح ✅");
        window.location.href = "home page.html";
      }
    });
  }
});
