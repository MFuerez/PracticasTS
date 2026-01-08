function SVGAnimatedEnumeration(){
    let n1 = parseFloat(document.getElementById("n1").value);
    let n2 = parseFloat(document.getElementById("n2").value);

    if(n1 >= 0 && n2 >= 0){
        let suma = n1 + n2;
       
        alert("El resultado de la suma es: " + suma);
    }
}