const API_URL = 'https://flynn.boolean.careers/exercises/api/random/mail';
const emailList = document.getElementById('email-list');
const refreshBtn = document.getElementById('refresh-btn');

// Funzione per generare e mostrare 10 email
function loadEmails() {
  emailList.innerHTML = ''; // svuota la lista
  for (let i = 0; i < 10; i++) {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        const li = document.createElement('li');
        li.textContent = data.response;
        emailList.appendChild(li);
      })
      .catch(err => console.error('Errore:', err));
  }
}

// Carica le email al primo avvio
loadEmails();

// Ricarica le email al click del bottone
refreshBtn.addEventListener('click', loadEmails);
