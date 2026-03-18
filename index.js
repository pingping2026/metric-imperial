/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
const convertBtn = document.getElementById("convert-btn")
const inputEl = document.getElementById("input-el")
const lengthEl = document.getElementById("length-el")
const volumeEl = document.getElementById("volume-el")
const massEl = document.getElementById("mass-el")

convertBtn.addEventListener("click", function(){
    const meter = inputEl.value * 3.281
    const feet = inputEl.value / 3.281
    const liter = inputEl.value * 0.264
    const gallon = inputEl.value / 0.264
    const kilogram = inputEl.value * 2.204
    const pound = inputEl.value /2.204
    
    lengthEl.textContent = `${inputEl.value} meters = ${meter.toFixed(3)} feet | 
    ${inputEl.value} feet = ${feet.toFixed(3)} meters `
    
    volumeEl.textContent = `${inputEl.value} liters = ${liter.toFixed(3)} gallons | 
    ${inputEl.value} gallons = ${gallon.toFixed(3)} liters `
    
    massEl.textContent = `${inputEl.value} kilos = ${kilogram.toFixed(3)} pounds | 
    ${inputEl.value} pounds = ${pound.toFixed(3)} kilos `
    
    inputEl.value = ""
    
})