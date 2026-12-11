import { useEffect, useRef, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Image from 'react-bootstrap/Image';
import Navbar from 'react-bootstrap/Navbar';
import { Link, useLocation } from 'react-router-dom';

/**
 * Fixed top bar with the logo. It stays faded over the full-screen header image and fades
 * to solid once the bottom of that image has scrolled up past the bar.
 */
const Navigation = () => {
    const barRef = useRef<HTMLElement>(null);
    const [solid, setSolid] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        let frame: number | null = null;
        const update = () => {
            frame = null;
            const banner = document.querySelector('.banner-wrapper');
            const barHeight = barRef.current?.offsetHeight ?? 0;
            // Pages without a header image get the solid bar straight away.
            setSolid(!banner || banner.getBoundingClientRect().bottom <= barHeight);
        };
        const schedule = () => { if (frame === null) frame = requestAnimationFrame(update); };

        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        schedule();
        return () => {
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            if (frame !== null) cancelAnimationFrame(frame);
        };
    }, [pathname]);

    return <Navbar ref={barRef} variant="dark" fixed="top" className={`w-100 bg-navbar ${solid ? 'solid' : ''}`}>
        <Container>
            <Navbar.Brand as={Link} to="/">
                <Image
                    alt=""
                    src="assets/images/logo.png"
                    width="200"
                    height="80"
                    className="d-inline-block align-top"
                />
            </Navbar.Brand>
        </Container>
    </Navbar>;
};

export default Navigation;
