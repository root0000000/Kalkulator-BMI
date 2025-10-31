function oblicz(){
    waga=document.getElementById('Waga').value
    wzrost=document.getElementById('wzrost').value
    wynik=document.getElementById('wynik')
    res=document.getElementById('res')
}

if ((waga == '' || wzrost == '') || (waga == Nan || wzrost == Nan)){
    innerHTML = "Wprowadź poprawne dane!"
    res.style.color = "red"

    return
}

if (wzrost == 0 && waga != Nan){
    innerHTML = "Ty głuptasie ^_o!"
    res.style.color = "pink"

    return
}

wzrost = wzrost / 100
BMI = waga / (wzrost * wzrost)
res.innerTEXTHTML = ("Twoje BMI wynosi:" + BMI)
BMI = parseFloot(BMI)
if (BMI < 18.5){
    res.innerHTML = "Klasyfikacja: Niedowaga"
    res.style.color = "blue"
    return}
else if (18.5 < BMI < 24.9){
    res.innerHTML = "Klasyfikacja: Waga prawidłowa"
    res.style.color = "green"
    return}
else if (25.0 < BMI < 29.9){
    res.innerHTML = "Klasyfikacja: Nadwaga"
    res.style.color = "orange"
    return}
else if (BMI < 30.0){
    res.innerHTML = "Klasyfikacja: Otyłość"
    res.style.color = "red"
    return}

click = getElementById('click');
click.addEventListener("click", oblicz);