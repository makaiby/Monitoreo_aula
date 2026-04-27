// Registrar el Service Worker para funcionamiento Offline
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(reg => console.log('Service Worker registrado con éxito'))
            .catch(err => console.log('Error al registrar Service Worker', err));
    });
}