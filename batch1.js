console.log(Hello);
const first=document.getElementById("p1");
first.innerHTML="some text"
function example(){
    console.log("Hello");
}
const input=document.getElementById("input");
const output=document.getElementById("output");
input.addEventListener("input",()=>{
        output.textContent=input.value
})

const second=document.createElement("p")