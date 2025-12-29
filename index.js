let btnOne = document.getElementById("random-btn-one")
let btnTwo = document.getElementById("random-btn-two")
let passEl = document.getElementById("password-el")
console.log(passEl)
let passOne = ""
let passTwo = ""
let characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?", "/"];

function generateRandomPassword(){
    let randomPassword = ""
    let randomIndex = 0
    for(let i = 0; i < 15; i++){
        randomIndex = Math.floor(Math.random() * characters.length)
        randomPassword += characters[randomIndex]
    }
    return randomPassword
}

function getRandomPassword(){
    passOne = generateRandomPassword()
    passTwo = generateRandomPassword()
    btnOne.textContent= passOne
    btnTwo.textContent= passTwo
    passEl.value = ""
}

function fillRandomPassOne(){
    passEl.value = passOne
}

function fillRandomPassTwo(){
    passEl.value = passTwo
}