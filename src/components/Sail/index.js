import React from 'react';
import Comments from './Comments';
import SailImage from './SailImageV2';
import CurveInfo from '../Curves/CurveInfo';
import Grid from '@material-ui/core/Grid';
import ImageData from './ImageData';
import LogData from './LogData';
import AppBar from '../UI/AppBar';

const axios = require('axios');

class TrueNorthSASail extends React.Component {
    constructor(props) {
        super(props);

        //let u = this.getUrlVars();

        this.state = {
            name: '',
            url: '',  
            ratio: 1,
            updated: false,
            curves: [],
            selectedCurve: null,
            selectedLine: null,
            lines: [],
            centreline: false,
            centrelineTwist: 0,
            points: [],
            Xmin: 0,
            Ymin: 0,
            pointer: 'default',
            imageInfo: null,
            imageTime: false,
            imageSRC: '',
            image:null,
            project: false,
            projectDir: false,
            projectName: '',
            saildialog: false,
            sail: '',
            sailType: '',
            isImage: false,
            Log: '',
            LogData: [],
            comments:"",   
          }; 

    }

componentDidMount() {
    this.getUrlVars();
}

getUrlVars =() => {
    let vars = {};
    let parts = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function(m,key,value) {
        vars[key] = value;
    });
    let x = "https://www.dropbox.com" + vars.x;
    this.readSails(x);
}

/*
fetchURLfile = (uRl, callback) =>{
   
    this.myImage.myspinner.handleClickOpen();
    const PROXY_URL = 'https://cors-anywhere.herokuapp.com/';
    const myURL = (uRl);
    const newURL = myURL.replace('dl=0', "raw=1")
    axios.get(newURL)
    .then(response=> {
       callback(response.data);
    })
  }
*/

fetchURLfile = (uRl, callback) =>{
   
  this.myImage.myspinner.handleClickOpen();
  const myURL = (uRl);
  const newURL = myURL.replace('dl=0', "raw=1")
  console.log("fetching " + newURL);
  axios.get("https://thingproxy.freeboard.io/fetch/" + newURL)
    .then(response=> {
      callback(response.data);
    })
}


 readSails = (uRl) =>{

    const self = this;
    
    this.fetchURLfile(uRl,(value) =>{  

        this.setState({isImage:true});
        const myURL = (value.imagePath);
        const newURL = myURL.replace('dl=0', "raw=1");
        this.myImage.openSail(newURL, value, ()=>{
          
        })

    });
}

render() {

    const {url, imageLoading} = this.state;
    let curveInfo;
    const {imageInfo} = this.state;
    
    if(this.state.curves.length > 0){
      let crvs = [...this.state.curves];
      crvs.sort((a, b) => (a.name > b.name) ? 1 : -1)
      curveInfo = (<CurveInfo data={crvs} editHandler={this.editCurve}></CurveInfo>);
    }


    let img = (        
        <SailImage ref={node => {this.myImage = node;}}  app={this} />
        );
    

    let imgInfo;
    let logInfo;
    let comments;

  
    if(this.state.isImage){
      imgInfo = (
        <ImageData ref={node => {this.imageDataRef = node;}}  data={imageInfo} sail={this.state.sail} app={this}></ImageData>
      );

      logInfo = (
        <LogData ref={node=>{this.loginforef = node;}} app={this} data={imageInfo}></LogData>
      );

      comments = (
        <Comments ref={node=>{this.commentsref = node;}} app={this}></Comments>
      );
   }

   let app_bar = (
    <AppBar 
      projectName={"TrueNorth Sail Analysis"}
      app={this}>
    </AppBar>
  );

    return (
        <div style={{height:'100%', minHeight:"100vh"}}>
          {app_bar} 
         
        <Grid 
            style={{padding:'5px 5px 5px 5px'}} 
            container>   

            <Grid item xs={12} sm={12} md={7} lg={7} style={{padding:'5px 5px 5px 5px'}}  ref={this.imageGrid}>
              {img}
            </Grid>

            <Grid item xs={12} sm={12} md={5} lg={5} style={{padding:'5px 5px 5px 5px', marginBottom:"10px"}}>
                {imgInfo}
                {curveInfo}
                {logInfo}
                {comments}
            </Grid>

          </Grid>   
          </div>  
        );
    }
}
    
export default TrueNorthSASail;