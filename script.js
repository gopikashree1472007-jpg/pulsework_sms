
const updateBanner = (message, color) => {
    document.getElementById("banner").innerText = message;

    document.getElementById("banner").style.backgroundColor = color;
};

// Welcome message when page loads
window.onload = () => {
    alert("Welcome! System Status Checker");

    updateBanner("System is Checking...", "orange");

    checkSystemStatus();
};

// Promise to check system status
const checkStatus = () => {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let status = Math.random() > 0.5;

            if (status) {
                resolve("System is Online");
            } else {
                reject("System is Offline");
            }

        }, 2000);

    });
};

// Check system status
const checkSystemStatus = () => {

    updateBanner("System is Checking...", "orange");

    checkStatus()
        .then((message) => {
            updateBanner(message, "green");
        })
        .catch((message) => {
            updateBanner(message, "red");
        });

};