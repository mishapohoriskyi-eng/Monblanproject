import {
    Box,
    styled,
} from "@mui/material";
import logo from '../assets/images/logo.png';


const HeaderLogo = () => {
    return (
        <HeaderLogoBlock>
            <img src={logo} alt="Logo" />
        </HeaderLogoBlock>
    )
}

const HeaderLogoBlock = styled(Box)({
    flex: '0 0 138px'
});


export default HeaderLogo;