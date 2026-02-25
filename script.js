function calc(){
    
    let a = document.getElementById("bill").value;
    let b = document.getElementById("perc").value;
    let ans = Number(a) + (Number(b) / 100 * Number(a));
    let txt = document.getElementById("bhardo");
    txt.innerText = ans;
}