const HandleBeli = (namaProduk) => {
    alert('Terimakasih\nkamu membeli : $(namaProduk)\n\n(ini demo - belum ada pembayaran sungguhan)');
};

if('serviceWorker' in nsvigator){
    navigator.serviceWorker.register('gtdocs/Belajar20%HTML/devstore/sw.js')
        .then(() => console.log('service worker terdaftar'))
        .catch((err) => console.log('SW gagal.',err));
};

let deferredPrompt;
const btnInstal = document.getElementById('btn-install');

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    btnInstal.hidden = false;
});

btnInstal.addEventListener('click', async() =>{
    if(!deferredPrompt)return;
    deferredPrompt.prompt();
    const {outcome} = await deferredPrompt.userChoice;
    console.log(outcome === 'accepted' ? '✅ Di-install!' : '❌ Dibatalkan' );
    deferredPrompt = null;
    btnInstal.hidden = true;
});