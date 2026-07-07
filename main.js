function resultCheker() {
    let a = document.getElementById("input").value;


    if (a >= 80 && a<= 100) {
        document.getElementById("result").innerText= "Great: A+"
    }
    else if (a >= 70 && a<= 79) {
        document.getElementById("result").innerText= "Great: A"
    }
    else if (a >= 60 && a<= 69) {
        document.getElementById("result").innerText= "Great: A-"
    }
    else if (a >= 50 && a<= 59) {
        document.getElementById("result").innerText= "Great: B"
    }
    else if (a >= 40 && a<= 49) {
        document.getElementById("result").innerText= "Great: C"
    }
    else if (a >= 33 && a<= 39) {
        document.getElementById("result").innerText= "Great: D"
    }
    else if (a >= 0 && a<= 32) {
        document.getElementById("result").innerText= "Great: F"
    }
    else {
        document.getElementById("result").innerText= "Error"
    }

}