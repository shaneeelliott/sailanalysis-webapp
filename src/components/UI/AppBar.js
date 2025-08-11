import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import Bar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import DrawerMenu from './DrawerMenu';
import Avatar from '@material-ui/core/Avatar';
import Grid from '@material-ui/core/Grid';

const styles = {

  rootbar: {
    width: '100%',
    flexGrow: 1,
    zIndex: 2,
    display: "flex"
  },
  grow: {
    flexGrow: 1,
  },
  menuButton: {
    marginLeft: -12,
    marginRight: 20,
  },
};

class AppBar extends React.Component {
constructor(props){
    super(props);

    this.state = {
        projectName: '',
      };

}


  render() {
    const { classes } = this.props;

    return (
        <Bar position="static" style={{color: "#fff" , backgroundColor: "#3f51b5"}}>
          <Toolbar variant="dense">
            <DrawerMenu app={this.props.app}></DrawerMenu>
            <Typography  variant="subtitle1" color="inherit" className={classes.grow}>
            {this.props.projectName}
            </Typography>
          </Toolbar>
        </Bar>
    );
  }
}

AppBar.propTypes = {
  classes: PropTypes.object.isRequired,
};

export default withStyles(styles)(AppBar);