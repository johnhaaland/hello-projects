const flashLightBtn = document.getElementById("flashlight-btn");
const changeBackground = document.getElementById("flashlight");

flashLightBtn.addEventListener("click", function() {
    if (flashLightBtn.textContent === "Turn On") {
        changeBackground.style.backgroundColor = "#fff3b0";
        flashLightBtn.textContent = "Turn Off"
        changeBackground = true
    }else {
        changeBackground.style.backgroundColor = "#000";
        flashLightBtn.textContent = "Turn On"
        changeBackground = false
    }
})