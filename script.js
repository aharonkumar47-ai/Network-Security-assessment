function startDemoScan() {

    const button = document.querySelector(".scan-button");

    const target = document.getElementById("target").value;

    const startPort = parseInt(
        document.getElementById("startPort").value
    );

    const endPort = parseInt(
        document.getElementById("endPort").value
    );


    if (target.trim() === "") {
        alert("Please enter a target.");
        return;
    }


    if (startPort < 1 || endPort > 65535 || startPort > endPort) {
        alert("Please enter a valid port range.");
        return;
    }


    button.innerText = "⏳ SCANNING...";
    button.disabled = true;


    setTimeout(function () {

        button.innerText = "✓ SCAN COMPLETED";
        button.disabled = false;

        document.getElementById("totalPorts").innerText =
            endPort - startPort + 1;

        alert(
            "Demo scan completed for " +
            target +
            ".\n\nReal Python scanning will be connected in Stage 2."
        );

    }, 2000);
}