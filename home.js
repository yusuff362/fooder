function opn(){
    document.getElementById('men').style.display='none';
    document.getElementById('del').style.display='inline';
    document.getElementById('menu').style.display='block';
}
function cls (){
    document.getElementById('men').style.display='block';
    document.getElementById('del').style.display='none';
    document.getElementById('menu').style.display='none';
}
function submit(){
let email=document.getElementById('Email').value;
if(email==="Yusuffbashit67@gmail.com"){
    alert("Thanks you for subscribing!we will keep updated with the latest constructiontips,and project news.");
}
// if empty
else{
alert("Please input a valid Email");
}
// clear input

}