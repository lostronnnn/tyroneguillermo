document.addEventListener("DOMContentLoaded", function(){

const form = document.querySelector("form");

if(form){
form.addEventListener("submit", function(e){

const name = document.querySelector("input[type='text']");
const email = document.querySelector("input[type='email']");

if(name && email){

if(name.value === "" || email.value === ""){
alert("Please complete all fields.");
e.preventDefault();
}
else{
alert("Form submitted successfully!");
}

}

});

}

});

function toggleProjects(){

const section = document.getElementById("skills");

if(section.style.display === "none"){
section.style.display="block";
}
else{
section.style.display="none";
}

}