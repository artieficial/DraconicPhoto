import { socialLinks } from '@data/site';

const Contact = () => (
    <section className="contact text-light text-center py-5">
        <h2 className="mb-4">Need a photographer?</h2>
        <div className="d-flex justify-content-center gap-4">
            {socialLinks.map(link => (
                <a
                    key={link.label}
                    className="contact-link"
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    title={link.label}
                >
                    <i className={`bi ${link.icon}`} aria-hidden />
                </a>
            ))}
        </div>
    </section>
);

export default Contact;
