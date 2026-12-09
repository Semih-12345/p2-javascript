let title = document.getElementById("title")
let foto = document.getElementById("foto")
function light(){
title.textContent = "light mode";
title.style.color = "#000000";
document.backgroundColor = "#FFFFFF";
}

function dark(){
title.textContent = "dark mode";
title.style.color = "#FFFFFF";
document.backgroundColor = "#000000";
}