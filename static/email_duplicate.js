document.getElementById("btnCheckDuplicate").onclick = function () {

    let emails = document.getElementById("inputEmails")
        .value
        .split("\n")
        .map(x => x.trim())
        .filter(x => x !== "");

    //const emails = document.getElementById("inputEmails").value;

    fetch("/check_duplicate_email", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            emailText: emails
        })
    })
    .then(response => response.json())
    .then(data => {

        document.getElementById("resultEmails").value =
            data.result;

        document.getElementById("inputTotal").value =
            data.input_total;

        document.getElementById("resultTotal").value =
            data.result_total;
    });
};

document.getElementById("btnCopyResult").onclick =
function () {

    navigator.clipboard.writeText(
        document.getElementById("resultEmails").value
    );

    alert("Copied!");
};