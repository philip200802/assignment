function grade() {
        let scoreInput = Number(numberOne.value)
        if (scoreInput === "") {
            show.style.display = 'block'
            show1.style.display = "none"
        } else if (scoreInput <= 100 && scoreInput >= 70) {
            show1.style.display = 'block'
            show.style.display = 'none'
            show1.style.color = "green"
            show1.innerHTML = `A  = Excellent`
        } else if (scoreInput < 70 && scoreInput >= 60) {
            show1.style.display = 'block'
            show.style.display = 'none'
            show1.style.color = "green"
            show1.innerHTML = `B = Very Good`
        } else if (scoreInput < 60 && scoreInput >= 50) {
            show1.style.display = 'block'
            show.style.display = 'none'
            show1.style.color = "black"
            show1.innerHTML = `C = Good`
        } else if (scoreInput < 50 && scoreInput >= 45) {
            show1.style.display = 'block'
            show1.style.color = "black"
            show1.innerHTML = `D = Pass`
            show.style.display = 'none'
        } else if (scoreInput < 45 && scoreInput >= 40) {
            show1.style.display = 'block'
            show.style.display = 'none'
            show1.innerHTML = `E = Poor`
        } else if (scoreInput < 40 && scoreInput >= 0) {
            show1.style.display = 'block'
            show1.style.color = "red"
            show1.innerHTML = `F = Fail`
            show.style.display = 'none'

        } else {
            show.style.display = "block"
            show1.style.display = "none"
        }
    }
