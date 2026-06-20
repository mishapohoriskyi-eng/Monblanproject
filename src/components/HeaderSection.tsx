import {
    Box,
    styled,
} from "@mui/material";
import HeaderLogo from "../components/HeaderLogo"
import HeaderInfo from "../components/HeaderInfo"


const HeaderSection = () => {
    return (
        <HeaderSectionMain>
            <HeaderLogo />
            <HeaderInfo />
        </HeaderSectionMain>
    )
}

const HeaderSectionMain = styled(Box)(({ theme }) => ({
    padding: "6px 15px 28px 15px",
    margin: '0 auto',
    maxWidth: "866px",
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '86px',
    position: 'relative',
    zIndex: 10,
    [theme.breakpoints.down("md")]: {
        flexWrap: 'wrap',
        gap: '30px'
    },
}));


export default HeaderSection;