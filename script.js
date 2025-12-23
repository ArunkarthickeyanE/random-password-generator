var password1="";
var password2="";



const chars = ['0','1','2','3','4','5','6','7','8','9','a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z','A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z','!','@','#','$','%','^','&','*','(',')','_','+','-','=','{','}','[',']','|',':'];


function generate(){
    password1="";
    password2="";
   
    for (let i=1;i<=6;i++){
    var rand1=Math.floor(Math.random()*20);
    var rand2=Math.floor(Math.random()*20);
    password1+=chars[rand1];
    password2+=chars[rand2];
    var rand1=Math.floor(Math.random()*84);
    var rand2=Math.floor(Math.random()*83);

    password1+=chars[rand1];
    password2+=chars[rand2];
}

     const text1 = document.getElementById("pass1").innerText=password1;
     const text2 = document.getElementById("pass2").innerText=password2;

}


function cp1(){

    const cntent1 = document.getElementById("pass1").innerText;

    navigator.clipboard.writeText(cntent1);
    alert("copied");


}
function cp2(){

    const cntent2 = document.getElementById("pass2").innerText;

    navigator.clipboard.writeText(cntent2);
    alert("copied");


}