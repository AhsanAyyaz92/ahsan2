let regForm = document.querySelector(".register-form");
let allInput = regForm.querySelectorAll("input");
let allRegData = [];

if(localStorage.getItem("allRegData") !=null){
  allRegData=JSON.parse(localStorage.getItem("allRegData"))
}
console.log(allRegData)
//adding data
regForm.onsubmit = (e)=>{
     e.preventDefault();
     allRegData.push({
        name : allInput[0].value,
        email : allInput[1].value,
        mobile : allInput[2].value,
        DOB : allInput[3].value,
        password : allInput[4].value,
        profile : url =="" ? "profile.avif" : url
});
     localStorage.setItem("allRegData",JSON.stringify(allRegData));
     swal("Data Inserted", "successfully !", "success");
}
//reading photo
allInput[5].onchange =()=>{
    let fReader = new FileReader();
    fReader.readAsDataURL(allInput[5].files[0]);
    fReader.onload=(e)=>{
         url = e.target.result;
        console.log(url);
    }
}