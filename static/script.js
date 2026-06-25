document.getElementById("btnOpen").onclick=function(){
 let url=document.getElementById("sheetUrl").value;
 if(url) window.open(url,"_blank");
};

document.getElementById("columnType").addEventListener("change", function () {
    let selectedValue = this.value;
    const resultTitle = document.getElementById("resultTitle");
    //console.log("Selected:", selectedValue);

    if (selectedValue === "Booking No") {
        resultTitle.textContent = "Result Booking Number List";
    } else if (selectedValue === "Container No") {
        resultTitle.textContent = "Result Container Number List";
    }
});

document.getElementById("btnCopy").onclick=function(){
 navigator.clipboard.writeText(document.getElementById("resultArea").value);
 alert("Copied!");
};

document.getElementById("btnExecute").onclick=function(){
 fetch("/execute",{
   method:"POST",
   headers:{"Content-Type":"application/json"},
   body:JSON.stringify({
     url:document.getElementById("sheetUrl").value,
     columnType:document.getElementById("columnType").value
   })
 }).then(r=>r.json())
   .then(data => {
    document.getElementById("resultArea").value = data.result;

    // count total container
    let total = 0;
    if (data.result.trim() !== "") {
        total = data.result
                    .split("\n")
                    .map(x => x.trim())
                    .filter(x => x !== "").length;
    }

    document.getElementById("totalContainer").value = total;
})
   .catch(e=>alert(e));
};


document.getElementById("btnOpen2").onclick = function () {
    let url = document.getElementById("sheetUrl2").value;
    if (url !== "") {
        window.open(url, "_blank");
    }
};

document.getElementById("columnType2").addEventListener("change", function () {
    let selectedValue = this.value;
    const resultTitle1 = document.getElementById("resultTitle1");
    const resultTitle2 = document.getElementById("resultTitle2");
    //console.log("Selected:", selectedValue);

    if (selectedValue === "Booking Number") {
        resultTitle1.textContent = "Booking Number List Exist";
        resultTitle2.textContent = "Booking Number List Not Exist";
    } else if (selectedValue === "Container Number") {
        resultTitle1.textContent = "Container Number List Exist";
        resultTitle2.textContent = "Container Number List Not Exist";
    }
});

document.getElementById("btnCopyExist").onclick = function () {
    navigator.clipboard.writeText(
        document.getElementById("existArea").value
    );
};

document.getElementById("btnCopyNotExist").onclick = function () {
    navigator.clipboard.writeText(
        document.getElementById("notExistArea").value
    );
};

document.getElementById("btnExecute1").onclick = function () {
    let cntrLst = document.getElementById("resultArea")
                .value
                .split("\n")
                .map(x => x.trim())
                .filter(x => x !== "");

    fetch("/execute1", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            url: document.getElementById("sheetUrl2").value,
            columnType: document.getElementById("columnType2").value,
            cntrLst: cntrLst
        })
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById("existArea").value = data.exist;
        document.getElementById("notExistArea").value = data.not_exist;

        let totalExist = 0; 
        if (data.exist.trim() !== "") { 
          totalExist = data.exist 
          .split("\n") 
          .map(x => x.trim()) 
          .filter(x => x !== "").length; 
        }

        let totalNotExist = 0; 
        if (data.not_exist.trim() !== "") { 
          totalNotExist = data.not_exist 
          .split("\n") 
          .map(x => x.trim()) 
          .filter(x => x !== "").length; 
        }

        document.getElementById("totalContainer1").value = totalExist; 
        document.getElementById("totalContainer2").value = totalNotExist;
    });
};