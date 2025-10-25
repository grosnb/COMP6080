import Header from "./Header";
import Footer from "./Footer";

const Slido = () => {
  return (
    <div style={{height: '100vh'}}>
      <Header />
        <div style={{height: 'calc(100% - 130px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
          
        </div>
      <Footer />
    </div>
  );
}

export default Slido;
