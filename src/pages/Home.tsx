
import Hero from '../components/Hero' //Encabezado de la página
import Collections from '../components/Collections' //Sección de colecciones de joyas
import Craftsmanship from '../components/Craftsmanship' //Sección que destaca la artesanía de VÉON
import Testimonials from '../components/Testimonials' //Sección de testimonios de clientes satisfechos
import Stores from '../components/Stores' //Sección que muestra las ubicaciones de las tiendas físicas de VÉON
import Newsletter from '../components/Newsletter' //Sección para suscribirse al boletín de noticias de VÉON
import About from '../components/About' //Sección que proporciona información sobre la historia y la filosofía de VÉON
import Contact from '../components/Contact' //Sección de contacto para que los clientes puedan comunicarse con VÉON
import { useNavigate } from 'react-router-dom'; // Hook para navegar programáticamente entre páginas

const Home = () => {
    const navigate = useNavigate();

    const openCollection = (key: string) => {
        navigate(`/collection/${key}`);
    };

    return (
        <>
            <Hero />
            <Collections onOpenCollection={openCollection} />
            <Craftsmanship />
            <Testimonials />
            <Stores />
            <Newsletter />
            <About />
            <Contact />
        </>
    );
};

export default Home;
