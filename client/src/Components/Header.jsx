import { AppBar, Toolbar } from '@mui/material';

const Header = () => {
    const logo = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToxh0xb-WD-7eo4u587C3hGQFZlbr8aKifKA&s";

    return (
        <AppBar color='secondary' position='static'>
            <Toolbar>
                <img src={logo} alt = "logo" style={{width:120}}/>
            </Toolbar>
        </AppBar>
    )
}

export default Header;