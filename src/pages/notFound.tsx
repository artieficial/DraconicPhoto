import { useEffect } from 'react';
import { Link } from 'react-router-dom';

/** Shown for any address that isn't a page, including albums that don't exist. */
const NotFound = () => {
    useEffect(() => { document.title = 'Page not found · Draconic Photo'; }, []);

    return <section className="not-found min-vh-100 d-flex flex-column align-items-center justify-content-center text-light text-center px-3">
        <p className="not-found-code text-white-50 fw-semibold mb-2">404</p>
        <h1 className="mb-4">The dragon you're looking for lives in another cave</h1>
        <Link to="/" className="btn btn-outline-light btn-lg px-4">Go Back</Link>
    </section>;
};

export default NotFound;
