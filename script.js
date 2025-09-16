document.addEventListener('DOMContentLoaded', () => {
    
    const calculateBtn = document.getElementById('calculateBtn');
    const resultDiv = document.getElementById('result');

    calculateBtn.addEventListener('click', () => {
        const heightCm = parseFloat(height.value);
        const weightKg = parseFloat(weight.value);

        if (isNaN(heightCm) || isNaN(weightKg) || heightCm <= 0 || weightKg <= 0) {
            resultDiv.innerHTML = "Please enter valid positive numbers for height and weight.";
            resultDiv.style.color = "red";
            return;
        }

        // Convert height from cm to meters
        const heightMeters = heightCm / 100;

        // Calculate BMI
        const bmi = weightKg / (heightMeters * heightMeters);

        // Determine BMI category
        let category = '';
        let color = '';
        if (bmi < 18.5) {
            category = 'Underweight';
            color = 'orange';
        } else if (bmi >= 18.5 && bmi <= 24.9) {
            category = 'Normal weight';
            color = 'green';
        } else if (bmi >= 25 && bmi <= 29.9) {
            category = 'Overweight';
            color = 'purple';
        } else {
            category = 'Obese';
            color = 'red';
        }

        resultDiv.innerHTML = `Your BMI is: ${bmi.toFixed(2)} (${category})`;
        resultDiv.style.color = color;
    });
});