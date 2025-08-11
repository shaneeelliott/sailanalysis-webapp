import React from 'react';
import { css } from '@emotion/core';
// First way to import
import { PulseLoader } from 'react-spinners';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import Typography from '@material-ui/core/Typography';
import Grid from '@material-ui/core/Grid';

 
// Can be a string as well. Need to ensure each key-value pair ends with ;
const override = css`
    display: block;
    margin: 0 auto;
`;
 
class MySpinner extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: true,
      open: false,
      text: props.text,
    }
  }

  handleClickOpen = () => {
    this.setState({ open: true });
  };

  handleClose = () => {
    this.setState({ open: false });
  };

  render() {
    return (
        <div>
        <Dialog
          open={this.state.open}
          onClose={this.handleClose}
        >
          <DialogContent>
            <Grid container direction={"column"} style={{width: "200px", height: "200px"}} justify={'center'} alignItems={'center'}>  

            <div className='sweet-loading'>
                <PulseLoader
                css={override}
                sizeUnit={"px"}
                size={20}
                color={'#123abc'}
                loading={this.state.loading}
                />
            </div> 
            <Typography  color='textPrimary' variant='h5' align="center" style={{padding:'15px 0px 0px 0px'}}>
                {this.state.text}
            </Typography>

            </Grid>
          </DialogContent>
        </Dialog>  
        </div>
    )
  }
}

export default MySpinner