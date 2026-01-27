import Nav from "../components/Nav";
import HistoryCard from "@components/Cards/historyCard";
import AppAutorizadas from "@components/Cards/AppsAutorizadas";
import ActiveSessionsCard from "@components/Cards/Sesiones_apps";
import EditarPerfilCard from "@components/Cards/Name";
import PerfilContrasenaCard from "@components/Cards/PerfilContrasenaCard";
import PasswordExpirationCard from "@components/Cards/PasswordExpirationCard"; 
import RfidCardDisplay from "@components/Cards/RfidCardDisplay"; 

// Main Page after login
const Home = ({  userEmail }) => {
  
  // Cards to render in the home go here
  const cardsToRender = [
    <EditarPerfilCard userEmail={userEmail} />,
    <PerfilContrasenaCard />,
    <PasswordExpirationCard />, 
    <RfidCardDisplay />,
    <ActiveSessionsCard />,
    <AppAutorizadas />,
    <HistoryCard />,
  ];

  return (
    <main className="min-h-screen bg-(--color-primary)">
      <div
        style={{ maxWidth: "1600px" }}
        className="mx-auto px-4 md:px-12 lg:px-24"
      >
        {/* Navegation Menu */}
        <Nav />
        
        {/* Cards */}
        <section className="columns-1 md:columns-2 lg:columns-3 gap-6 py-8">
          {/* Cards rendering */}
          {cardsToRender.map((card, index) => {
            return <div key={index} className="break-inside-avoid mb-6">{card}</div>;
          })}
        </section>
      </div>
    </main>
  );
};

export default Home;
