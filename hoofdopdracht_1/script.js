let title = document.getElementById("title")
let foto = document.getElementById("foto")
function light(){
title.textContent = "light mode";
title.style.color = "#000000";
document.body.style.backgroundColor = "#FFFFFF";
foto.src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyv9UM0qPG9WGvySS8UdDLocm47MCRZ-p0L0oOMbz4bw&s=10"
}

function dark(){
title.textContent = "dark mode";
title.style.color = "#FFFFFF";
document.body.style.backgroundColor = "#000000";
foto.src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYsUzpMlXlU4W5QkOvDPes8J7iYw2sqlp3_HUb7XNdiQ&s=10"
}