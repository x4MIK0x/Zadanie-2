
const kont = document.getElementById('kontener');

kont.textContent = "ZMIENNE";

let a = 5;
let b = 7;
let c = 8;

// Zadanie 1 

kont.innerHTML += "<br>Suma liczb " + a + ", " + b + ", " + c + " równa się " + (a+b+c);

// Zadanie 2 

kont.innerHTML += "<br>Średnia liczb " + a + ", " + b + ", " + c + " wynosi " + ((a+b+c)/3).toFixed(2);

// Zadanie 3 

let d = 10;
let e = 5;

kont.innerHTML += "<br><br>Suma liczb " + d + " i " + e + " wynosi " + (d+e);
kont.innerHTML += "<br>Różnica liczb " + d + " i " + e + " wynosi " + (d-e);
kont.innerHTML += "<br>Iloczyn liczb " + d + " i " + e + " wynosi " + (d*e);

// Zadanie 4 

let f = 25;

kont.innerHTML += "<br><br>Pierwiastek z liczby " + f + " wynosi " + Math.sqrt(f);

// Zadanie 5 

const bok = 5;

kont.innerHTML += "<br><br>Pole kwadratu o długości boku " + bok + " wynosi " + (bok*bok);

// Zadanie 6 

a = 5;
b = 10;
const wysokość = 20;
const pole_podstawy= a*b;
const pole_1_boku= a*wysokość
const pole_2_boku=b*wysokość
const pole= 2*(pole_podstawy + pole_1_boku + b*wysokość)

kont.innerHTML += "<br><br>Pole prostopadłościanu wynosi " + (2*(a*b + a*wysokość + b*wysokość));

// Zadanie 7 

const promien = 20;
const pole_kola = Math.PI * Math.pow(promien,2)
const obwod_kola = 2*Math.PI*promien
kont.innerHTML += "<br><br>Pole koła o promieniu " + promien + " wynosi " + pole_kola.toFixed(2);
kont.innerHTML += "<br>Obwód koła o promieniu " + promien + " wynosi " + obwod_kola.toFixed(2);

// Zadanie 8Math.round(pole_kola, 2)

const cena = 7;
const trasa = 360;
const spalanie = 8;
const koszt = trasa/100 * spalanie * cena;

kont.innerHTML += "<br><br>Koszt przejazdu z Gdańska do Szczecina wynosi " + koszt.toFixed(2) + " zł";

// Zadanie 10 

const kwota = 100;
const oprocentowanie = 0.08;
const podatek = 0.19;
let zysk_brutto = kwota * oprocentowanie;
let zysk = zysk_brutto - (kwota * oprocentowanie * podatek);

kont.innerHTML += "<br><br>Zysk z inwestycji wynosi " + zysk.toFixed(2) + " zł";


