subscirbeBtn = document.getElementById("submit");
inputTxt = document.getElementById("input");


subscirbeBtn.addEventListener("click", function(){
    if(inputTxt.value === ""){
        alert("Please enter Email Address");
        return;
    }
    alert("Thank you for subscribing!");
    inputTxt.value = "";
})