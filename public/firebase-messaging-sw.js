importScripts('https://www.gstatic.com/firebasejs/4.8.1/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/4.8.1/firebase-messaging.js');

console.log("firebase-messaging-sw")

firebase.initializeApp({
    messagingSenderId: '311002226719' // troque pelo seu sender id 
});

let messaging = null;
if (firebase.messaging.isSupported()) {
    messaging = firebase.messaging()
}
