let giocatore = Math.floor(Math.random() * 6) + 1; // math.random in questo caso genera un nuomero casuale tra 0 e 5.999ecc... / lo arrotondo per difetto con Math.floor / aggiungo 1 per arrivare a 6
let computer = Math.ceil(Math.random() * 6) //Math.ceil arrotonda per eccesso ... versione alternativa

console.log("Giocatore:", giocatore);
console.log("Computer:", computer);

if (computer>giocatore){
    console.log('hai perso')
}
else if (computer<giocatore){
    console.log('hai vinto')
}
else{
    console.log('pari')
}
