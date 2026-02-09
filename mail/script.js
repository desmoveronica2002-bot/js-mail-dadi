let lista_invitati = ['Veronica@gmail.com','Sara@gmail.com','Giulia@gmail.com','Martina@gmail.com','Sofia@gmail.com','Kessya@gmail.com','Ilenia@gmail.com'];

const mail = prompt('mail');
let risultato=false; //dato boolean

for(i=0;i<lista_invitati.length;i++){ //metodo alternativo al break (let i=0;risultato===false && i<lista_invitati, i++)
    if(mail==lista_invitati[i]){
        risultato=true; //dato boolean
        break; // mi permette di non scrollare tutto il contenuto dela lista ma fermarsi 
    }
}

    if(risultato){  //dato boolean non serve rimettere == true perchè è già true
        console.log('sei invitato');
    }
    else{
        console.log('non sei invitato');
    }
