import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Button from '@material-ui/core/Button';
import Snackbar from '@material-ui/core/Snackbar';
import IconButton from '@material-ui/core/IconButton';
import CloseIcon from '@material-ui/icons/Close';

class SimpleSnackbar extends React.Component {
    constructor(props){
      super(props);
  
      this.state = {
          open: false, 
          setOpen: false,
          duration: 5000,
          text: "",
      };
    } 

    handleOpen = (text) => {
        this.setState({open:true, text: text, duration:null});
    }
    
    handleClose = (event) => {
        this.setState({open:false})
    }

    lastMsg = (event) => {
      this.setState({duration:2000})
    }
  
  
    render() {
        const close = {padding: "8px"}
        const {open, setOpen, text, duration} = this.state;

        return (
            <div>
              <Snackbar
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'left',
                }}
                open={open}
                autoHideDuration={duration}
                onClose={this.handleClose}
                ContentProps={{
                  'aria-describedby': 'message-id',
                }}
                message={<span id="message-id">{text}</span>}
                action={[
                  <IconButton
                    key="close"
                    aria-label="close"
                    color="inherit"
                    style={close}
                    onClick={this.handleClose}
                  >
                    <CloseIcon />
                  </IconButton>,
                ]}
              />
            </div>
          );
    }
  }
  
  export default SimpleSnackbar

