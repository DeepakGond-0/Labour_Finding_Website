    document.getElementById("year").textContent = new Date().getFullYear();

    const sendOtpBtn = document.getElementById("sendOtpBtn");
    const otpArea = document.getElementById("otpArea");
    const demoOtpMsg = document.getElementById("demoOtpMsg");
    const verifyOtpBtn = document.getElementById("verifyOtpBtn");
    const successMsg = document.getElementById("successMsg");
    const phoneInput = document.getElementById("phone");

    const DEMO_OTP = "690835";

    sendOtpBtn.addEventListener("click", () => {
      const phone = phoneInput.value.trim();
      if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
      }

      otpArea.classList.remove("hidden");
      demoOtpMsg.textContent = `📱 Demo OTP: ${DEMO_OTP}`;
      demoOtpMsg.style.color = "#007f7f";
      successMsg.classList.add("hidden");
    });

    verifyOtpBtn.addEventListener("click", () => {
      const enteredOtp = document.getElementById("otpInput").value.trim();

      if (enteredOtp === DEMO_OTP) {
        successMsg.textContent = "✅ Labour Registration Submitted Successfully!";
        successMsg.classList.remove("hidden");
        otpArea.classList.add("hidden");
      } else {
        alert("❌ Incorrect OTP! Please try again.");
      }
    });