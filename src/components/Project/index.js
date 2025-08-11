import React from 'react';
import ProjectTable from "./ProjectTable";
import AppBar from '../UI/AppBar';

class TrueNorthSAHome extends React.Component {
    constructor(props) {
        super(props);

        let u = this.getUrlVars();

        this.state = {
            name: '',
            url: u,       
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
    console.log(x);
    return x;
}

render() {

    const {url} = this.state;

    let app_bar = (
        <AppBar 
          projectName={"TrueNorth Sail Analysis"}
          app={this}>
        </AppBar>
      );

    return (

        <div style={{height:'100%'}}>
           {app_bar}
           <ProjectTable ref={node=>{this.tableref = node;}} app={this} url={url}></ProjectTable>      
        </div>

        );
    }
}
    
export default TrueNorthSAHome;