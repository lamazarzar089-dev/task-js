
const myForm = document.getElementById("myForm");
const resultBox = document.getElementById("resultBox");

myForm.onsubmit = function (e) {
    e.preventDefault(); 

    const textValue = document.getElementById("txtData").value;
    const numberValue = document.getElementById("numData").value;
    const dateValue = document.getElementById("dateData").value;

    const fileInput = document.getElementById("fileData").files[0];
    const videoInput = document.getElementById("videoData").files[0];
    const audioInput = document.getElementById("audioData").files[0];

    const fileName = fileInput ? fileInput.name : "No file";
    const videoName = videoInput ? videoInput.name : "No video";
    const audioName = audioInput ? audioInput.name : "No audio";

    const userData = {
        text: textValue,
        number: numberValue,
        date: dateValue,
        file: fileName,
        video: videoName,
        audio: audioName
    };
    console.log("my data:", userData);
    localStorage.setItem("userInputs", JSON.stringify(userData));
    showDataOnPage(userData);
};

function showDataOnPage(data) {
    resultBox.style.display = "block"; 
    
    document.getElementById("viewText").textContent = data.text;
    document.getElementById("viewNumber").textContent = data.number;
    document.getElementById("viewDate").textContent = data.date;
    document.getElementById("viewFile").textContent = data.file;
    document.getElementById("viewVideo").textContent = data.video;
    document.getElementById("viewAudio").textContent = data.audio;
}

window.onload = function () {
    const savedData = localStorage.getItem("userInputs");
    if (savedData) {
        const parsedData = JSON.parse(savedData);
        showDataOnPage(parsedData);
    }
};