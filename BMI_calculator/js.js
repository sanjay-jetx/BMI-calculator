function calculateBMI() {
  let weight = document.getElementById("weight").value;
  let height = document.getElementById("height").value;

  if (weight === "" || height === "" || weight <= 0 || height <= 0) {
    document.getElementById("result").innerText = "⚠️ Please enter valid weight and height.";
    return;
  }

  // Convert height from cm to meters
  height = height / 100;

  // BMI Formula = weight / (height * height)
  let bmi = (weight / (height * height)).toFixed(2);

  // BMI Category
  let category = "";
  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi >= 18.5 && bmi < 24.9) {
    category = "Normal weight";
  } else if (bmi >= 25 && bmi < 29.9) {
    category = "Overweight";
  } else {
    category = "Obesity";
  }

  document.getElementById("result").innerText = `Your BMI is: ${bmi} (${category})`;
}
