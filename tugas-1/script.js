const imageSlider = document.querySelector(".image-slider")
const image = document.querySelectorAll(".image")

const prevButton = document.getElementById("prev-btn")
const nextButton = document.getElementById("next-btn")

const buttonInput = document.querySelector('.input-btn')
const input = document.getElementById('input')
const textReplace = document.getElementById('replace-text')
const headerText = document.getElementById('header-text')

const header = document.getElementById('header');

buttonInput.addEventListener('click' , function () {
    if (input.value.length > 10 || input.value.length < 4) return alert("Karakter harus 4-10")
    textReplace.innerHTML = `Selamat datang ${input.value}`
    input.value = ''
})

let inEventFlag = false
let imageIndex = 1;


window.onload = function () {
    const clientRect = imageSlider.getBoundingClientRect()
    const slideLength = clientRect.width*0/3
    imageSlider.parentElement.scrollLeft += slideLength
}
function updateButtonBackground () {
    const styleClass = [
        {
            button : "button-purple-theme",
            text : "text-purple-theme",
            header : "header-purple-theme"
        } , {
            button : "button-green-theme",
            text : "text-green-theme",
            header : "header-green-theme"
        } , {
            button : "button-orange-theme",
            text : "text-orange-theme",
            header : "header-orange-theme"
        }
    ]
    buttonInput.classList.forEach(elementClass => {
        if (elementClass.includes("theme")) {
            buttonInput.classList.remove(elementClass);
            buttonInput.classList.add(styleClass[imageIndex-1].button)
        }
    })
    header.classList.forEach(elementClass => {
        if (elementClass.includes("theme")) {
            header.classList.remove(elementClass);
            header.classList.add(styleClass[imageIndex-1].header)
        }
    })
    headerText.classList.forEach(elementClass => {
        if (elementClass.includes("theme")) {
            headerText.classList.remove(elementClass);
            headerText.classList.add(styleClass[imageIndex-1].text)
        }
    })
    textReplace.classList.forEach(elementClass => {
        if (elementClass.includes("theme")) {
            textReplace.classList.remove(elementClass);
            textReplace.classList.add(styleClass[imageIndex-1].text)
        }
    })
}

nextButton.addEventListener("click" , function () {
    if (inEventFlag) return
    
    const clientRect = imageSlider.getBoundingClientRect()
    const slideLength = clientRect.width/3
    const target = imageSlider.parentElement.scrollLeft + slideLength
    const slope = (slideLength / 30) 
    

    if(clientRect.width - target < 1) return 
    imageIndex++
    updateButtonBackground()
    // console.log("NEXT")
    inEventFlag = true
    const intervalTime = setInterval(function () {
        imageSlider.parentElement.scrollLeft += slope
        if (target-imageSlider.parentElement.scrollLeft < 1) {
            imageSlider.parentElement.scrollLeft = target
            clearInterval(intervalTime);
            inEventFlag = false
        }
    } , 1)
})

prevButton.addEventListener("click" , function () {
    if (inEventFlag ) return
    
    const clientRect = imageSlider.getBoundingClientRect()
    const slideLength = clientRect.width/3
    const target = imageSlider.parentElement.scrollLeft - slideLength
    const slope = (slideLength / 30) 
    
    if (0 == imageSlider.parentElement.scrollLeft) return
    imageIndex--
    updateButtonBackground()
    // console.log("PREV")
    inEventFlag = true
    const intervalTime = setInterval(function () {
        imageSlider.parentElement.scrollLeft -= slope 
        if (imageSlider.parentElement.scrollLeft <= target || imageSlider.parentElement.scrollLeft ==0) {
            imageSlider.parentElement.scrollLeft = target
            clearInterval(intervalTime);
            inEventFlag = false
        }
    } , 1)
})