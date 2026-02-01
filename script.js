function calculateBMI() {
    let height = document.getElementById("height").value;
    let weight = document.getElementById("weight").value;

    if (height === "" || weight === "") {
        alert("Please enter both height and weight!");
        return;
    }

    // Convert height from cm to meters
    let heightInMeters = height / 100;

    // Calculate BMI
    let bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);

    document.getElementById("bmiValue").textContent = bmi;

    let result = "";

    if (bmi < 18.5) {
        result = "Underweight";
    } else if (bmi >= 18.5 && bmi < 24.9) {
        result = "Normal weight";
    } else if (bmi >= 25 && bmi < 29.9) {
        result = "Overweight";
    } else {
        result = "Obese";
    }

    document.getElementById("resultText").textContent = result;
}
