import React, { Component } from 'react';

import { withFirebase } from '../Firebase';
import Navigation from '../Navigation';
import { Link } from 'react-router-dom';
import * as ROUTES from '../../constants/routes';
import { withAuthorization } from '../Session';

import AppBar from '../UI/AppBar';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import logo from '../Images/TrueNorth.png';
import Button from '@material-ui/core/Button';
import Avatar from '@material-ui/core/Avatar';

class HomePage extends Component {
  constructor(props) {
    super(props);

    this.state = {
      loading: false,
      projects: [],
    };
  }

  componentDidMount() {

   this.setState({ loading: true });

   let projects = [];

   let user = this.props.firebase.currentUser();

   let userKey = emailToKey(user.email);

   let userProjects;
   this.props.firebase.user(userKey).on('value', snapshot => {
    const userObject = snapshot.val();
    userProjects = userObject.projects;

    if(userProjects){
        const userProjectsList = Object.keys(userProjects).map(key => ({
          ...userProjects[key],
          uid: key,
        }));

        this.props.firebase.projects().on('value', snapshot => {
          const projectsObject = snapshot.val();

          const projectsList = Object.keys(projectsObject).map(key => ({
            ...projectsObject[key],
            uid: key,
          }));

          userProjectsList.map(project => {
            let x = projectsList.find(e => e.name == project.name);
            if(x){
              let y = x.users.find(e => e.user == user.email);
              if(y){
                this.props.firebase.userProject(user.email, project.name, (result) =>{
                    projects.push(result);
                });
              }else{
                this.props.firebase.deleteProjectfromUser(user.email, project.name);
              }
            }
          });

          this.setState({
            projects: projects,
            loading: false,
          });

        });

    }else{
      console.log("user has no projects");
    }

  });

  }

  notificationPermission = () => {
    this.props.firebase.askForPermissioToReceiveNotifications((token)=>{
      let user = this.props.firebase.currentUser();
      this.props.firebase.db.ref('Users/' + emailToKey(user.email) + "/token").set(token).then(()=>{

        }) 

      })
  }

  emailToKey = (emailAddress) => {
    return emailAddress.replace(/[.]/g, '%20');
  }

  componentWillUnmount() {
    this.props.firebase.projects().off();
  }

  render() {
    const { projects, loading } = this.state;

    const boxStyle = { 
      maxWidth:'95%',
      minHeight:'250px',
      minWidth:'250px',
      width: 'fit-content', 
      background:'rgba(181, 181, 181, 0.07)', 
      borderRadius:'3px', 
      padding:'15px', 
      margin: '0px 5px 20px 5px',
      boxShadow:'0 8px 12px 0 rgba(0, 0, 0, 0.24), 0 6px 20px 0 rgba(0, 0, 0, 0.18)'
    };

    let app_bar = (
      <AppBar 
        projectName={"TrueNorth Sail Analysis"}
        app={this}>
      </AppBar>
    );

    return (
      <div style={{height:'100%'}}>
        {app_bar}
        <div style={{minHeight:'100vh',margin:"0px", position: "fixed", width: "100%", height: "100%", left: "0px", top: "0px", padding: "54px 4px 0px 4px" }}>
            <Grid container direction="column" justify={'flex-start'} alignItems={'center'}>
                    <Typography variant="subtitle1" style={{marginTop:'20px',paddingBottom:'10px', color:'black', textAlign:'center'}}>
                        MY PROJECTS
                    </Typography>
                    <Grid container direction="column" justify={'flex-start'} alignItems={'center'} style={boxStyle}>

                    {loading && <div>Loading ...</div>}

                    {projects.map(project => (
                      <Link to={"/project?x=" + (project.link.replace('https://www.dropbox.com', ""))} style={{textDecoration: 'none', marginTop:'10px'}}>                    
                          <Button  style={{zIndex:2, borderRadius:'5px', border:'1px solid #cecece', minWidth:'250px'}} color="inherit" onClick={null}>
                          <Grid container direction="row" justify="flex-start" alignItems="center">
                          <Avatar style={{color: '#fff', backgroundColor:"deepOrange[500]"}}>{project.name.substring(0, 1)}</Avatar> 
                          <Typography variant="subtitle2" style={{color:'black', textAlign:'center', flex: 1, marginRight:'12px'}}>
                               {project.name}
                          </Typography> 
                          </Grid>
                          </Button>                  
                      </Link>
                    ))}
                    </Grid>

                    <Button variant="contained" color="primary" style={{}} onClick={this.notificationPermission}>
                          Enable notifications
                    </Button>

            </Grid>
        </div>
      </div>
    );
  }
}

function emailToKey(emailAddress) {
  return emailAddress.replace(/[.]/g, '%20');
}

const ProjectList = ({ projects }) => (

  <ul>
    {projects.map(project => (
      <li>
        <span>
          <strong>Project:</strong> {project.name}
        </span>
      </li>
    ))}
  </ul>


);

const condition = authUser => !!authUser;

export default withFirebase(withAuthorization(condition)(HomePage));
