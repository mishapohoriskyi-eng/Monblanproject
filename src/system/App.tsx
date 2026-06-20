import {
  Box,
  styled,
} from "@mui/material";
import HeaderSection from "../components/HeaderSection"
import ContentSection from "../components/ContentSection"
import pictureLeft from '../assets/images/pictureLeft.png';
import pictureRight from '../assets/images/absolute-right.png';

function App() {


  return (
    <Main>
      <HeaderSection />
      <ContentSection />
      <Pictureleft>
        <img src={pictureLeft} alt="picture" />
      </Pictureleft>
      <PictureRight>
        <img src={pictureRight} alt="picture" />
      </PictureRight>
    </Main>
  )
}

const Main = styled(Box)(({ theme }) => ({
  position: 'relative',
  padding: '0 0 200px 0',
  [theme.breakpoints.down("md")]: {
    padding: '0 0 50px 0',
  },
}));

const Pictureleft = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: '0',
  left: '0',
  zIndex: 1,
  width: '46%',
  textAlign: "right",
  overflow: "hidden",
  display: "flex",
  justifyContent: 'flex-end',
  '& img': {
    width: '1236px',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '0',
    left: '0',
    width: '100%',
    height: '177px',
    background: 'white',
    opacity: 0.5,
    zIndex: 5,
  },
  [theme.breakpoints.down("md")]: {
    display: 'none'
  },
}));



const PictureRight = styled(Box)(({ theme }) => ({
  position: 'absolute',
  bottom: '41px',
  right: '0',
  [theme.breakpoints.down("sm")]: {
    display: 'none'
  },
}));


export default App;
