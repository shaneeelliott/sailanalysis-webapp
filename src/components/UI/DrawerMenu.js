import React from 'react';

import { Link } from 'react-router-dom';
import * as ROUTES from '../../constants/routes';
import { AuthUserContext } from '../Session';

import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import Drawer from '@material-ui/core/Drawer';
import Button from '@material-ui/core/Button';
import List from '@material-ui/core/List';
import Divider from '@material-ui/core/Divider';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import InboxIcon from '@material-ui/icons/MoveToInbox';
import HomeIcon from '@material-ui/icons/Home';
import MailIcon from '@material-ui/icons/Mail';
import IconButton from '@material-ui/core/IconButton';
import MenuIcon from '@material-ui/icons/Menu';
import Typography from '@material-ui/core/Typography';

const styles = {
  list: {
    width: 250,
  },
  fullList: {
    width: 'auto',
  },
  menuButton: {
    marginLeft: -12,
    marginRight: 20,
  },
  heading: {
    padding: '5px 16px 0px 15px',
    marginBottom: '-10px',
  }
};

class DrawerMenu extends React.Component {
  constructor(props){
    super(props);
    }
  state = {
    top: false,
    left: false,
    bottom: false,
    right: false,
  };

  toggleDrawer = (side, open) => () => {
    this.setState({
      [side]: open,
    });
  };

  render() {
    const { classes } = this.props;

    return (
      <div>
        <IconButton style={{zIndex:2}} onClick={this.toggleDrawer('left', true)} className={classes.menuButton} color="inherit" aria-label="Menu">
              <MenuIcon />
        </IconButton>

        <Drawer open={this.state.left} onClose={this.toggleDrawer('left', false)}>
          <div
            tabIndex={0}
            role="button"
            onClick={this.toggleDrawer('left', false)}
            onKeyDown={this.toggleDrawer('left', false)}
            >
              <List>
                <ListItem button onClick={null}>
                  <Link to={ROUTES.HOME} style={{textDecoration: 'none'}}> 
                    <ListItemIcon>{<InboxIcon/>}</ListItemIcon>
                    <ListItemText primary={'Home'}/>
                  </Link>
                </ListItem>
                <ListItem button onClick={null}>
                    <ListItemIcon>{<InboxIcon/>}</ListItemIcon>
                    <ListItemText><Link to={ROUTES.ACCOUNT} style={{textDecoration: 'none'}}>Sign Out</Link> </ListItemText>
                </ListItem>
              </List>
          </div>
        </Drawer>
      </div>
    );
  }
}


DrawerMenu.propTypes = {
  classes: PropTypes.object.isRequired,
};

export default withStyles(styles)(DrawerMenu);