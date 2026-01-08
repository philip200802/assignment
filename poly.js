function validate() {
        let userInput = Number(numberThree.value)
        if (userInput == "") {
            show4.style.display = 'block'
            show5.style.display = "none"
        } else if (userInput <= 4.0 && userInput >= 3.5) {
            show5.style.display = 'block'
            show4.style.display = 'none'
            show5.style.color = "green"
            show5.innerHTML = 'Distinction'
        } else if (userInput < 3.50 && userInput >= 3.0) {
            show5.style.display = 'block'
            show4.style.display = 'none'
            show5.style.color = "green"
            show5.innerHTML = 'Upper Credit'
        } else if (userInput < 3.0 && userInput >= 2.5) {
            show5.style.display = 'block'
            show4.style.display = 'none'
            show5.style.color = "black"
            show5.innerHTML = 'Lower Credit'
        } else if (userInput < 2.5 && userInput >= 2.0) {
            show5.style.display = 'block'
            show4.style.display = 'none'
            show5.style.color = "red"
            show5.innerHTML = 'Pass'
        } else if (userInput < 2.0 && userInput >= 0) {
            show5.style.display = 'block'
            show4.style.display = 'none'
            show5.style.color = "red"
            show5.innerHTML = 'Fail'
        } else {
            show4.style.display = "block"
            show5.style.display = "none"
        }
    }