let tekstStuk = document.getElementById("tekststuk")
let budgetDisplay = document.getElementById("budgetdisplay")
let budget = 100
let product = 60


function buy(){
    
if (budget >= 60) {
    budget = (budget - product)
    tekstStuk.textContent = "U heeft genoeg geld!"
} else if (budget<= 60 )  {
    tekstStuk.textContent = "Helaas, te weinig geld"
}

budgetDisplay.textContent = budget
}

