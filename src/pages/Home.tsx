
import Hero from '../components/Hero'
import Collections from '../components/Collections'
import Craftsmanship from '../components/Craftsmanship'
import Testimonials from '../components/Testimonials'
import Stores from '../components/Stores'
import Newsletter from '../components/Newsletter'
import About from '../components/About'
import Contact from '../components/Contact'
import { useNavigate } from 'react-router-dom';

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
