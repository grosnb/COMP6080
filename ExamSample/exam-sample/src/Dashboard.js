import { Typography } from "@mui/material";
import Footer from "./Footer";
import Header from "./Header";

const Dashboard = () => {
  return (
    <div style={{height: '100vh'}}>
      <Header />
        <div style={{height: 'calc(100% - 130px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
          <Typography sx={{color: 'red', fontSize: '2em'}}>
            Please choose an option from the navbar.
          </Typography>
          <Typography>
            Games won: {}
          </Typography>
        </div>
      <Footer />
    </div>
  );
}

export default Dashboard;
