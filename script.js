function showManual() {
    document.getElementById("manualCard").classList.remove("hidden");
    document.getElementById("deviceCard").classList.add("hidden");
}

function showDevice() {
    document.getElementById("deviceCard").classList.remove("hidden");
    document.getElementById("manualCard").classList.add("hidden");
}

async function predict() {

    const voltage = voltageInput();
    const current = currentInput();
    const percentage = percentageInput();

    await sendToAPI(voltage, current, percentage);
}

function voltageInput() {
    return Number(document.getElementById("voltage").value);
}

function currentInput() {
    return Number(document.getElementById("current").value);
}

function percentageInput() {
    return Number(document.getElementById("percentage").value);
}

async function sendToAPI(voltage, current, percentage) {

    const response = await fetch(
        "https://battery-sulfation-api.onrender.com/predict",
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ voltage, current, percentage })
        }
    );

    const data = await response.json();

    document.getElementById("efficiency").innerText =
        "Efficiency: " + data.efficiency.toFixed(2) + "%";

    document.getElementById("sulfation").innerText =
        "Sulfation: " + data.sulfation.toFixed(2) + "%";
}

// 🔌 DEVICE MODE (ESP32 READY)
function connectDevice() {
    document.getElementById("deviceStatus").innerText = "Connected";

    // Simulated ESP32 data (replace later)
    const voltage = 12.6;
    const current = 3.2;
    const percentage = 85;

    document.getElementById("liveVoltage").innerText = voltage;
    document.getElementById("liveCurrent").innerText = current;

    sendToAPI(voltage, current, percentage);
}
