import React from 'react';
import MaterialTable from 'material-table'
import CircularProgress from '@material-ui/core/CircularProgress';
import Grid from '@material-ui/core/Grid';
import { Route, Link, BrowserRouter, Redirect, Switch as Router } from 'react-router-dom';
import { forwardRef } from 'react';
 
import AddBox from '@material-ui/icons/AddBox';
import ArrowUpward from '@material-ui/icons/ArrowUpward';
import Check from '@material-ui/icons/Check';
import ChevronLeft from '@material-ui/icons/ChevronLeft';
import ChevronRight from '@material-ui/icons/ChevronRight';
import Clear from '@material-ui/icons/Clear';
import DeleteOutline from '@material-ui/icons/DeleteOutline';
import Delete from '@material-ui/icons/Delete';
import Edit from '@material-ui/icons/Edit';
import FilterList from '@material-ui/icons/FilterList';
import FirstPage from '@material-ui/icons/FirstPage';
import LastPage from '@material-ui/icons/LastPage';
import Remove from '@material-ui/icons/Remove';
import SaveAlt from '@material-ui/icons/SaveAlt';
import Search from '@material-ui/icons/Search';
import Refresh from '@material-ui/icons/Refresh';
import ViewColumn from '@material-ui/icons/ViewColumn';


const axios = require('axios');
const path = require('path');

const tableIcons = {
  Add: forwardRef((props, ref) => <AddBox {...props} ref={ref} />),
  Check: forwardRef((props, ref) => <Check {...props} ref={ref} />),
  Clear: forwardRef((props, ref) => <Clear {...props} ref={ref} />),
  DeleteOutline: forwardRef((props, ref) => <DeleteOutline {...props} ref={ref} />),
  Delete: forwardRef((props, ref) => <Delete {...props} ref={ref} />),
  DetailPanel: forwardRef((props, ref) => <ChevronRight {...props} ref={ref} />),
  Edit: forwardRef((props, ref) => <Edit {...props} ref={ref} />),
  Export: forwardRef((props, ref) => <SaveAlt {...props} ref={ref} />),
  Filter: forwardRef((props, ref) => <FilterList {...props} ref={ref} />),
  FirstPage: forwardRef((props, ref) => <FirstPage {...props} ref={ref} />),
  LastPage: forwardRef((props, ref) => <LastPage {...props} ref={ref} />),
  NextPage: forwardRef((props, ref) => <ChevronRight {...props} ref={ref} />),
  PreviousPage: forwardRef((props, ref) => <ChevronLeft {...props} ref={ref} />),
  ResetSearch: forwardRef((props, ref) => <Clear {...props} ref={ref} />),
  Search: forwardRef((props, ref) => <Search {...props} ref={ref} />),
  Refresh: forwardRef((props, ref) => <Refresh {...props} ref={ref} />),
  SortArrow: forwardRef((props, ref) => <ArrowUpward {...props} ref={ref} />),
  ThirdStateCheck: forwardRef((props, ref) => <Remove {...props} ref={ref} />),
  ViewColumn: forwardRef((props, ref) => <ViewColumn {...props} ref={ref} />)
};

class ProjectTable extends React.Component {
    constructor(props){
      super(props);
  
      this.state = {
        name: '',
        data: [],
        users: [],
        url: props.url,
        loadingMainsails: true,
        loadingHeadsails: true,
        loadingAsyms: false,   
        uRl: "",
        redirect: false,  
      }; 
      
    } 

    componentDidMount(){
      this.readSails(this.props.url);
    }

    updateTable = (uRl) => {
      let data = this.readSails(uRl);
      return data;
    }
    /*
    fetchURLfile = (uRl, callback) =>{
      const PROXY_URL = 'https://cors-anywhere.herokuapp.com/';
      const myURL = (uRl);
      const newURL = myURL.replace('dl=0', "raw=1")
      axios.get(newURL)
      .then(response=> {
         console.log(response);
         callback(response.data);
      })
      .catch(function (error) {
        let data = false;
        callback(data);
        console.log(error);
      })
      .finally(function () {

      });
    }
    */
    fetchURLfile = (uRl, callback) =>{
   
      const myURL = (uRl);
      const newURL = myURL.replace('dl=0', "raw=1")
      console.log("fetching project " + newURL);
      axios.get("https://thingproxy.freeboard.io/fetch/" + newURL)
        .then(response=> {
          console.log(response.data);
          callback(response.data);
        })
    }

    formatDecimals = (value, decimal) => {
      if(value){
        try{
          return this.countDecimals(value) > decimal ? value.toFixed(decimal) : value;
        }catch(err){
          return value;
        }       
      }else{
        return ''
      }
      
    }

    readSails = (uRl) =>{

      const self = this;
      
      this.fetchURLfile(uRl,(value) =>{  
    
      let results = [];
      let index = 0;

      if(value){
        self.setState({name:value.ProjectName, users:value.Users});
        if(value.Mainsails.length > 0){
          self.setState({loadingMainsails: true})
        }else{
          self.setState({loadingMainsails: false})
        }
        if(value.Headsails.length > 0){
          self.setState({loadingHeadsails: true})
        }else{
          self.setState({loadingHeadsails: false})
        }
        {value.Mainsails.map((sailPath,index) => {
          
          this.fetchURLfile(sailPath, (val) => { 

          if(val){

          let p50;

            if(val.curves == undefined){
              p50 = false;
            }else{
              p50 = val.curves.find(e => e.name == "50%");
            } 

          let tws = val.LogData.find(e => e.name.includes("TWS"));
          
          let parentId = "m" + index;
          
          let MainsailData1 = {
              id: "m" + index,
              backColor: "rgb(136, 174, 255)",
              sailPath: sailPath,
              sail: "Mainsail",
              code: val.sail,         
              date: val.imageTime,
              tws: tws ? this.formatDecimals(tws.value, 0) : "",
              pos: p50 ? p50.name : "",
              draft: p50 ? p50.draft.toFixed(1) : "",
              camber: p50 ? p50.camber.toFixed(3) : "",
              twist: p50 ? p50.twist.toFixed(1) : "",
              entry: p50 ? p50.EntryAngle.toFixed(0) : "",
              exit:  p50 ? p50.ExitAngle.toFixed(0) : "",
              front: p50 ? p50.frontPercent.toFixed(1) : "",
              back: p50 ? p50.backPercent.toFixed(1) : "",
          }

          results.push(MainsailData1);
          val.curves.sort((a, b) => (a.name > b.name) ? 1 : -1)
          {val.curves.map((curve,i) => {
              let MainsailData2 = {
                id: "m" + index.toString() + i.toString(),
                backColor: "#EEE",
                parentId: parentId,
                pos: curve.name,
                draft: curve.draft.toFixed(1),
                camber: curve.camber.toFixed(3),
                twist: curve.twist.toFixed(1),
                entry: curve.EntryAngle.toFixed(0),
                exit:  curve.ExitAngle.toFixed(0),
                front: curve.frontPercent ? curve.frontPercent.toFixed(1) : " ",
                back: curve.backPercent ? curve.backPercent.toFixed(1) : " ",
              } 
              results.push(MainsailData2);         
          })}
            this.setState({data:results});
           }
          })
          value.Mainsails[index+1] ? self.setState({loadingMainsails: true}) :  self.setState({loadingMainsails: false});
        }); 
      }

        {value.Headsails.map((sailPath,index) => {

          this.fetchURLfile(sailPath, (val) => { 
        
            if(val){

            let p50;

            if(val.curves == undefined){
              p50 = false;
            }else{
              p50 = val.curves.find(e => e.name == "50%");
            } 

          let tws = val.LogData.find(e => e.name.includes("TWS"));
          
          let parentId = "h" + index;
          
          let HeadsailData1 = {
              id: "h" + index,
              backColor: "rgb(214, 255, 214)",
              sailPath: sailPath,
              sail: "Headsail",
              code: val.sail,         
              date: val.imageTime,
              tws: tws ? this.formatDecimals(tws.value, 0) : "",
              pos: p50 ? p50.name : "",
              draft: p50 ? p50.draft.toFixed(1) : "",
              camber: p50 ? p50.camber.toFixed(3) : "",
              twist: p50 ? p50.twist.toFixed(1) : "",
              entry: p50 ? p50.EntryAngle.toFixed(0) : "",
              exit:  p50 ? p50.ExitAngle.toFixed(0) : "",
              front: p50 ? p50.frontPercent.toFixed(1) : "",
              back: p50 ? p50.backPercent.toFixed(1) : "",
          }

          results.push(HeadsailData1);
          val.curves.sort((a, b) => (a.name > b.name) ? 1 : -1)
          {val.curves.map((curve,i) => {
              let HeadsailData2 = {
                id: "h" + index.toString() + i.toString(),
                backColor: "#EEE",
                parentId: parentId,
                pos: curve.name,
                draft: curve.draft.toFixed(1),
                camber: curve.camber.toFixed(3),
                twist: curve.twist.toFixed(1),
                entry: curve.EntryAngle.toFixed(0),
                exit:  curve.ExitAngle.toFixed(0),
                front: curve.frontPercent ? curve.frontPercent.toFixed(1) : " ",
                back: curve.backPercent ? curve.backPercent.toFixed(1) : " ",
              } 
              results.push(HeadsailData2);         
          })}
          this.setState({data:results});

         }
        })  
        value.Headsails[index+1] ?  self.setState({loadingHeadsails: true}) :  self.setState({loadingHeadsails: false});
        }); 
      }
    }

    });

    }

    openSail = (id) => {
      let d = this.state.data.find(e => e.id == id);
      const newURL = d.sailPath.replace('https://www.dropbox.com', "")
      let newPath ="/Sail?x=" + newURL;
      this.setState({uRl: newPath, redirect: true});
    }

    render() {

        const {data, loadingMainsails, loadingHeadsails, name, redirect, uRl} = this.state;
        const projectName = this.props.app.state.projectName;

        if (redirect) {
          return <Redirect push to={uRl} />;
        }

        let page;
        if(loadingMainsails && data || loadingHeadsails  && data ){
           page=(
            <CircularProgress disableShrink style={{width:"100px", height:"100px"}}/>
           );
        }else{
          page=(
            <MaterialTable
            style={{maxWidth:"97%", padding:"0px 15px", boxShadow:'rgba(0, 0, 0, 0.2) 0px 8px 12px 0px, rgba(0, 0, 0, 0.2) 0px 6px 12px 0px'}}
            title={name}
            icons={tableIcons}
            columns={[
              { title: 'ID', field: 'id', hidden:true },
              { title: 'Color', field: 'backColor', hidden:true },
              { title: 'Sail', field: 'sail', cellStyle: { fontSize: "0.8rem", padding:'3px 5px', textAlign:'center'}, headerStyle: { fontSize: "0.75rem", padding:'3px 5px', textAlign:'center'} },
              { title: 'Code', field: 'code' , cellStyle: { fontSize: "0.8rem", padding:'3px 5px', textAlign:'center'}, headerStyle: { fontSize: "0.75rem", padding:'3px 5px', textAlign:'center'} },
              { title: 'DateTime', field: 'date' , cellStyle: { fontSize: "0.75rem", padding:'3px 5px', textAlign:'center'}, headerStyle: { fontSize: "0.75rem", padding:'3px 5px', textAlign:'center'}  },
              { title: 'TWS', field: 'tws' , type: 'numeric' , editable: "always", cellStyle: { fontSize: "0.8rem", padding:'3px 5px', textAlign:'center'}, headerStyle: { fontSize: "0.75rem", padding:'3px 5px', textAlign:'center'}  },
              { title: 'Position', field: 'pos' , type: 'numeric', cellStyle: { fontSize: "0.8rem", padding:'3px 5px', textAlign:'center'}, headerStyle: { fontSize: "0.75rem", padding:'3px 5px', textAlign:'center'} },
              { title: 'Draft', field: 'draft' , type: 'numeric', cellStyle: { fontSize: "0.8rem", padding:'3px 5px', textAlign:'center'}, headerStyle: { fontSize: "0.75rem", padding:'3px 5px', textAlign:'center'} },
              { title: 'Camber', field: 'camber' , type: 'numeric', cellStyle: { fontSize: "0.8rem", padding:'3px 5px', textAlign:'center'}, headerStyle: { fontSize: "0.75rem", padding:'3px 5px', textAlign:'center'} },
              { title: 'Twist', field: 'twist' , type: 'numeric', cellStyle: { fontSize: "0.8rem", padding:'3px 5px', textAlign:'center'}, headerStyle: { fontSize: "0.75rem", padding:'3px 5px', textAlign:'center'} },
              { title: 'Entry', field: 'entry' , type: 'numeric', cellStyle: { fontSize: "0.8rem", padding:'3px 5px', textAlign:'center'}, headerStyle: { fontSize: "0.75rem", padding:'3px 5px', textAlign:'center'} },
              { title: 'Exit', field: 'exit' , type: 'numeric', cellStyle: { fontSize: "0.8rem", padding:'3px 5px', textAlign:'center'}, headerStyle: { fontSize: "0.75rem", padding:'3px 5px', textAlign:'center'} },
              { title: 'Front', field: 'front', type: 'numeric' , cellStyle: { fontSize: "0.8rem", padding:'3px 5px', textAlign:'center'}, headerStyle: { fontSize: "0.75rem", padding:'3px 5px', textAlign:'center'} },
              { title: 'Back', field: 'back' , type: 'numeric', cellStyle: { fontSize: "0.8rem", padding:'3px 5px', textAlign:'center'}, headerStyle: { fontSize: "0.75rem", padding:'3px 5px', textAlign:'center'} },
            ]}
            data={data}        
            actions={[
              rowData => ({
                icon: tableIcons.Search,
                tooltip: 'open sail',
                onClick: (event, rowData) => this.openSail(rowData.id),
                hidden: rowData.parentId
              })
            ]}
            parentChildData={(row, rows) => rows.find(a => a.id === row.parentId)}
            options={{
              rowStyle: rowData => ({
                backgroundColor: (rowData.backColor),
              }),
              pageSize: 10,
              pageSizeOptions:[5,10],
              maxBodyHeight: "60vh",
              padding:"dense",
            }}
          />
          );
        }

        return (
          <Grid container style={{margin:"0px", position: "fixed", width: "100%", height: "100%", left: "0px", top: "0px"}} justify={'center'} alignItems={'center'}> 
          {page} 
          </Grid>
          
        )
    }


}
      
export default ProjectTable;


/*
[
              { id: 1, sail: 'Mainsail', code: 'MNAP-5', date: "2019-07-05 12:56:29", tws: 13.9, pos:"50%", draft: 34, camber: 0.114, twist: 14, entry:42, exit:12, front: 0.82, back: 0.64},
              { id: 2, parentId: 1, pos:"25%", draft: 34, camber: 0.114, twist: 14, entry:42, exit:12, front: 0.82, back: 0.64},
              { id: 3, parentId: 1, pos:"50%", draft: 34, camber: 0.114, twist: 14, entry:42, exit:12, front: 0.82, back: 0.64},
              { id: 4, parentId: 1, pos:"75%", draft: 34, camber: 0.114, twist: 14, entry:42, exit:12, front: 0.82, back: 0.64},
              { id: 5, sail: 'Headsail', code: 'J15-5', date: "2019-07-06 12:56:29", tws: 13.9, pos:"50%", draft: 34, camber: 0.114, twist: 14, entry:42, exit:12, front: 0.82, back: 0.64},
            ]


*/