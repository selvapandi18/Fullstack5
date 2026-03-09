app.post("/bmicalculator", function (req, res) {

    const name = req.body.name;
    let height = Number(req.body.height);   // user enters cm
    const weight = Number(req.body.weight);

    // Convert cm to meters
    height = height / 100;

    if (height <= 0 || weight <= 0) {
        return res.send("<h2>Enter valid values</h2><a href='/'>Go Back</a>");
    }

    const bmi = weight / (height * height);

    let category = "";

    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 24.9) category = "Normal";
    else if (bmi < 29.9) category = "Overweight";
    else category = "Obese";

    res.send(`
        <h1>BMI Result</h1>
        <h3>Hello ${name}</h3>
        <p>Your BMI is: <strong>${bmi.toFixed(2)}</strong></p>
        <p>Category: <strong>${category}</strong></p>
        <br>
        <a href="/">Go Back</a>
    `);
});