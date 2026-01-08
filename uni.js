function system() {
        let scoreInput = Number(numberTwo.value)
                if (scoreInput == "") {
            show2.style.display = 'block'
            show3.style.display = "none"
        } else if (scoreInput <= 5.0 && scoreInput >= 4.5) {
            show3.style.display = 'block'
            show2.style.display = 'none'
            show3.style.color = "green"
            show3.innerHTML = 'First Class Honours'
        } else if (scoreInput < 4.50 && scoreInput >= 3.5) {
            show3.style.display = 'block'
            show2.style.display = 'none'
            show3.style.color = "green"
            show3.innerHTML = 'Second Class Upper'
        } else if (scoreInput < 3.5 && scoreInput >= 2.5) {
            show3.style.display = 'block'
            show2.style.display = 'none'
            show3.style.color = "black"
            show3.innerHTML = 'Second Class Lower'
        } else if (scoreInput < 2.5 && scoreInput >= 1.5) {
            show3.style.display = 'block'
            show2.style.display = 'none'
            show3.style.color = "black"
            show3.innerHTML = 'Third Class Honours'
        } else if (scoreInput < 1.50 && scoreInput >= 1.0) {
            show3.style.display = 'block'
            show2.style.display = 'none'
            show3.style.color = "red"
            show3.innerHTML = 'Pass'
        } else if (scoreInput < 1 && scoreInput >= 0) {
            show3.style.display = 'block'
            show2.style.display = 'none'
            show3.style.color = "red"
            show3.innerHTML = 'Fail'
        } else {
            show2.style.display = "block"
            show3.style.display = "none"
        }
    }