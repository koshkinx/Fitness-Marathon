function calculateMacros() {

    let targetWeight = document.getElementById("targetWeight").value

    if (!targetWeight) {
        alert("Введите желаемый вес")
        return
    }

    let protein = targetWeight * 2
    let carbs = targetWeight * 2
    let fat = targetWeight * 0.7

    let calories =
        protein * 4 +
        carbs * 4 +
        fat * 9

    protein = Math.round(protein)
    carbs = Math.round(carbs)
    fat = Math.round(fat)
    calories = Math.round(calories)

    let resultHTML = `
Белок: ${protein} г <br>
Углеводы: ${carbs} г <br>
Жиры: ${fat} г <br><br>
Калории: ${calories} kcal
`

    document.getElementById("result").innerHTML = resultHTML

    localStorage.setItem("macros", resultHTML)

}


function saveFood() {

    let food = document.getElementById("foodInput").value

    if (food === "") {
        alert("Введите питание")
        return
    }

    localStorage.setItem("foodLog", food)

    document.getElementById("foodLog").innerHTML =
        "<b>Сегодня вы ели:</b><br>" + food

    document.getElementById("foodInput").value = ""

}


function saveWeight() {

    let weight = document.getElementById("todayWeight").value

    if (weight === "") {
        alert("Введите вес")
        return
    }

    localStorage.setItem("todayWeight", weight)

    document.getElementById("weightLog").innerHTML =
        "Сегодняшний вес: <b>" + weight + " кг</b>"

}


function completeWorkout() {

    localStorage.setItem("workoutDone", "true")

    document.getElementById("workoutStatus").innerHTML =
        "✔ Тренировка выполнена!"

}


window.onload = function () {

    let savedMacros = localStorage.getItem("macros")
    if (savedMacros) {
        document.getElementById("result").innerHTML = savedMacros
    }

    let savedFood = localStorage.getItem("foodLog")
    if (savedFood) {
        document.getElementById("foodLog").innerHTML =
            "<b>Сегодня вы ели:</b><br>" + savedFood
    }

    let savedWeight = localStorage.getItem("todayWeight")
    if (savedWeight) {
        document.getElementById("weightLog").innerHTML =
            "Сегодняшний вес: <b>" + savedWeight + " кг</b>"
    }

    let workoutDone = localStorage.getItem("workoutDone")
    if (workoutDone) {
        document.getElementById("workoutStatus").innerHTML =
            "✔ Тренировка выполнена!"
    }

}