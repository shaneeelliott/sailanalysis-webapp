import React, { Component } from 'react';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import logo from '../Images/TrueNorth.png';
import Button from '@material-ui/core/Button';

import { withRouter } from 'react-router-dom';
import { compose } from 'recompose';

import { SignUpLink } from '../SignUp';
import { PasswordForgetLink } from '../PasswordForget';
import { withFirebase } from '../Firebase';
import * as ROUTES from '../../constants/routes';

const SignInPage = () => (
  <div>
    <SignInForm />
  </div>
);

const INITIAL_STATE = {
  email: '',
  password: '',
  error: null,
};

class SignInFormBase extends Component {
  constructor(props) {
    super(props);
    
    this.state = { ...INITIAL_STATE };
}

onChange = event => {
this.setState({ [event.target.name]: event.target.value });
};

onSubmit = event => {
const { email, password } = this.state;

this.props.firebase
  .doSignInWithEmailAndPassword(email, password)
  .then(() => {
    this.setState({ ...INITIAL_STATE });
    this.props.history.push(ROUTES.HOME);
  })
  .catch(error => {
    alert(error);
  });

event.preventDefault();
};

render() {

const boxStyle = { 
    maxWidth:'95%',
    width: 'fit-content', 
    background:'rgba(181, 181, 181, 0.07)', 
    borderRadius:'3px', 
    padding:'15px', 
    margin: '45px 5px 25px 5px',
    boxShadow:'0 8px 12px 0 rgba(0, 0, 0, 0.24), 0 6px 20px 0 rgba(0, 0, 0, 0.18)'
};

const inputBox = {
    border: '1.5px solid #000000',
    borderRadius: '3px',
    minWidth: '250px',
    padding: '10px',
    background: 'rgba(255, 255, 255, 0.01)',
    marginTop:'10px',
};

  const {
    password,
    email,
    error
  } = this.state;

  const isInvalid =
    email === '' ||
    password === '';

return (

<div style={{height:'100%'}}>
<div style={{minHeight:'92vh'}}>

<Grid container direction="column" justify={'center'} alignItems={'center'} style={{minHeight:'91vh'}}>

            <Grid container direction="column" justify={'center'} alignItems={'center'} style={boxStyle}>
            <img src={logo} style={{maxWidth: '250px', margin:'10px'}}/>
            <Typography variant="subtitle1" style={{marginTop:'15px',paddingBottom:'5px', color:'black', textAlign:'center'}}>
                LOGIN TO SAIL ANALYSIS
            </Typography>
            <input
                name="email"
                value={email}
                onChange={this.onChange}
                type="text"
                placeholder="Email"
                style={inputBox}
                />
            <input
                name="password"
                value={password}
                onChange={this.onChange}
                type="password"
                placeholder="Password"
                style={inputBox}
            />

                <Button variant="contained" disabled={isInvalid} color="primary" style={{marginTop:'15px'}} onClick={this.onSubmit}>
                   LOGIN
                </Button>

                <PasswordForgetLink />

            </Grid>
        </Grid>
</div>

<div style={{minHeight:'8vh', boxShadow:'0 0px 12px 0 rgba(0, 0, 0, 0.4), 0 0px 20px 0 rgba(0, 0, 0, 0.4)', backgroundColor:'#313131'}}>
<Grid container direction="row" justify={'center'} alignItems={'center'} style={{height:'8vh'}}>
<Typography variant="body2" style={{color:'white', textAlign: 'center'}}>
              Contact us at truenorthsailingsoftware@gmail.com | +27-84-600-6091
</Typography>
</Grid>
</div> 


</div>
);
}
}

const SignInForm = compose(
  withRouter,
  withFirebase,
)(SignInFormBase);

export default SignInPage;

export { SignInForm };
