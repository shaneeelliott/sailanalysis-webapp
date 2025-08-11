import app from 'firebase/app';
import 'firebase/auth';
import 'firebase/database';
import 'firebase/messaging';


const config = {
  apiKey: "AIzaSyCFMA3FVlxgsAJSVX_AoBX5_oGuW7NSMJg",
  authDomain: "truenorth-sailanalysis.firebaseapp.com",
  databaseURL: "https://truenorth-sailanalysis.firebaseio.com",
  projectId: "truenorth-sailanalysis",
  storageBucket: "truenorth-sailanalysis.appspot.com",
  messagingSenderId: "311002226719",
  appId: "1:311002226719:web:c6a141f8805bba30"
};

class Firebase {
  constructor() {
    app.initializeApp(config);

    this.auth = app.auth();
    this.db = app.database();
    this.messaging = null;
    if (app.messaging.isSupported()) {
      this.messaging = app.messaging()
    }

  }

  // *** Auth API ***

  askForPermissioToReceiveNotifications = async (callback) => {
    try {
      await this.messaging.requestPermission();
      const token = await this.messaging.getToken();
      callback(token);
    } catch (error) {
      console.error(error);
    }
  }

  doCreateUserWithEmailAndPassword = (email, password) =>
    this.auth.createUserWithEmailAndPassword(email, password);

  doSignInWithEmailAndPassword = (email, password) =>
    this.auth.signInWithEmailAndPassword(email, password);

  doSignOut = () => this.auth.signOut();

  doPasswordReset = email => this.auth.sendPasswordResetEmail(email);

  doPasswordUpdate = password =>
    this.auth.currentUser.updatePassword(password);

  // *** User API ***

  user = uid => this.db.ref(`Users/${uid}`);
  
  users = () => this.db.ref('Users');

  projects = () => this.db.ref('Projects');

  currentUser = () => this.auth.currentUser;

  deleteProjectfromUser = (user, project) => {
    this.db.ref('Users/' + emailToKey(user) + '/projects/' + project).remove()
    .then(function() {
      console.log("Remove succeeded.")
    })
    .catch(function(error) {
      console.log("Remove failed: " + error.message)
    });
  }

  userProject = (user, project, callback) => { 
    this.db.ref('Users/' + emailToKey(user) + '/projects/' + project) 
     .on('value', snapshot => {
        const pro = snapshot.val();
        callback(pro);
     });
  }

}

function emailToKey(emailAddress) {
  return emailAddress.replace(/[.]/g, '%20');
}

export default Firebase;
