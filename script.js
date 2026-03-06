function intramsChecker(){

let registration=document.querySelector('input[name="registration"]:checked').value;
let clearance=document.querySelector('input[name="clearance"]:checked').value;

let grade=document.getElementById("level").value;
let section=document.getElementById("section").value;

let output=document.getElementById("output");
let image=document.getElementById("image");

if(registration!="yes" || clearance!="yes"){
output.innerHTML="<b>Sorry you are not qualified</b>";
image.innerHTML="";
return;
}

let team="";
let img="";

if((grade=="10"||grade=="7") && section=="emerald"){
team="Green Hornets";
img="green hornets.jpg";
}

else if((grade=="10"||grade=="7") && section=="ruby"){
team="Yellow Tigers";
img="yellow tigers.jpg";
}

else if((grade=="9"||grade=="8") && section=="emerald"){
team="Red Bulldogs";
img="red bulldogs.jpg";
}

else{
team="Blue Bears";
img="blue bears.jpg";
}

output.innerHTML="<b>Congratulations! You are part of "+team+"</b>";

image.innerHTML="<img src='"+img+"'>";

}