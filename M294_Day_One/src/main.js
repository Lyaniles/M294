function calculate() {
// Retrieve values and parse them as numbers
    var maxpoints = parseFloat(document.getElementById("maxpoints").value);
    var ownpoints = parseFloat(document.getElementById("ownpoints").value);
// Perform Calc

    if (isNaN(maxpoints) || isNaN(ownpoints)){
        document.getElementById("result").innerHTML = "Bitte gib gültige Zahlenwerte ein";
    
        return;}
    var result = (ownpoints * 5 / maxpoints) + 1;

    if (result > 6) { document.getElementById("result").innerHTML = "Error: Überprüfe bitte deine Eingabe, da dein Ergbenis die Note 6 übersteigt"; return; }
    else if (result < 1) { document.getElementById("result").innerHTML = "Error: Überprüfe bitte deine Eingabe, da dein Ergebnis unter der Note 1 liegt"; return; }
    else 
    // display the result
    document.getElementById("result").innerHTML = result.toFixed(2);
}



calculate();