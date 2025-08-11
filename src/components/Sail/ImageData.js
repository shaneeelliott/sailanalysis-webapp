import React from 'react';
import Card from '@material-ui/core/Card';
import CardContent from '@material-ui/core/CardContent';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
var moment = require('moment');

class ImageData extends React.Component {
    constructor(props){
      super(props);
  
      this.state = {
        name: '',
        imageTime: '',
      }; 
    } 

    updateInfo = (info) => {
        //console.log(info);
        let dt = moment(info.DateTimeOriginal);
        let newDateTime;
        if(dt.isValid()){
            newDateTime = dt;
        }else{
            newDateTime = moment(info.DateTimeOriginal, "YYYY:MM:DD HH:mm:ss");          
        }
        this.setState({name:info.Name,
                       imageTime:newDateTime.format("YYYY-MM-DD HH:mm:ss")});
    }

    updateTime = (dateTime) => {
        this.setState({imageTime:dateTime});
        this.props.app.setState({imageTime:dateTime});
        this.props.app.loginforef.updateTime();
    }
    
  
    render() {

      const { project, isImage } = this.props.app.state;

      let info = null;

      let container1 = {
        padding: "2px",
        margin: "3px",
        borderRadius: "4px",
        backgroundColor: "#dadada"
      }

      let container2 = {
        padding: "2px",
        margin: "3px 0px",
        borderRadius: "4px",
        backgroundColor: "#dadada"
      }

      let textf = {
        flexGrow: 1,
        border: '0px',
        borderRadius: '4px',
        textAlign: 'center',
        fontFamily: 'sans-serif',
        fontSize:"13.5px"
      }

      let textf2 = {
        flexGrow: 1,
        border: '0px',
        borderRadius: '4px',
        textAlign: 'center',
        fontFamily: 'sans-serif',
        fontSize:"13.5px"
      }

      let cardheadr = {
        fontSize: "15px",
        padding: "4px 4px 4px 10px",
        color: "#3f51b5",
        textAlign: "center",
        fontWeight:" 500",
      }
      
      let cardbody = {
        padding: "2px 4px 4px 4px"
      }

      let card = {
        margin: '0px 0px 5px 0px',
        boxShadow:'rgba(0, 0, 0, 0.2) 0px 8px 12px 0px, rgba(0, 0, 0, 0.2) 0px 6px 12px 0px'
      }

      let sail = (this.props.sail);

      if(isImage){
        info = (
          <div style={{marginBottom:"10px"}}>
          <Card style={{card}}>       
            <div style={cardheadr}>Image Info</div>
                <CardContent style={cardbody}>
                    <Grid container direction="column" justify="center" alignItems="center">
                    <Grid container direction="row" justify="center" alignItems="center" style={container1}>
                      <Typography  color='textPrimary' variant='body2' align="center" style={{padding:'0px 6px 0px 3px', fontSize:"13.5px"}}>
                        Image:
                      </Typography>
                      <input value={this.state.name} id="first" name="first" type="text" size="12" style={textf}/>
                    </Grid>

                  <Grid container spacing={1}>
                    <Grid item xs={6}>
                      <Grid container direction="row" justify="center" alignItems="center" style={container2}>
                        <Typography  color='textPrimary' variant='body2' align="center" style={{padding:'0px 6px 0px 3px', fontSize:"13.5px"}}>
                          Image Time:
                        </Typography>
                          <input value={this.state.imageTime} id="first" name="first" type="text" size="12" style={textf2}/>
                      </Grid>
                    </Grid>
                    <Grid item xs={6}>
                      <Grid container direction="row" justify="center" alignItems="center" style={container2}>
                        <Typography  color='textPrimary' variant='body2' align="center" style={{padding:'0px 6px 0px 3px', fontSize:"13.5px"}}>
                          Sail: 
                        </Typography>
                          <input value={sail} id="first" name="first" type="text" size="12" style={textf2}/>
                      </Grid>
                    </Grid>
                  </Grid>
                  </Grid>
                </CardContent>
          </Card>    
          </div> 
        );
      }

      return (
        <div>
        {info}
        </div>
      );
    }
  }
  
  export default ImageData;