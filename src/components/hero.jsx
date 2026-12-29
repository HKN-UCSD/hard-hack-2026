import siteConfig from "../config/siteConfig.js";
import "../branding2027.css";

function Hero({ bannerSrc, tritonDroidsLogo, date, location, form }) {
    return (
        <div className="home-content">
            {bannerSrc ? (
                <div className="hero-artwork">
                    <img
                        className="hero-banner"
                        src={bannerSrc}
                        alt={siteConfig.bannerIncludesHosts
                            ? "HARD Hack, hosted by IEEE UC San Diego, HKN, and Triton Droids"
                            : "HARD Hack 2027"}
                    />
                </div>
            ) : (
                <h1 className="event-wordmark">HARD HACK <span>2027</span></h1>
            )}
            {(!bannerSrc || !siteConfig.bannerIncludesHosts) && (
                <div className="logos-container" aria-label="Hosted by HKN, IEEE and Triton Droids">
                    <img src="/media/logos/HKN-Logo-White.png" alt="HKN" className="sponsor-logo" />
                    <img src="/media/logos/IEEE-Logo-White.png" alt="IEEE" className="sponsor-logo" />
                    {tritonDroidsLogo
                        ? <img src={tritonDroidsLogo} alt="Triton Droids" className="sponsor-logo" />
                        : <span className="host-wordmark">Triton Droids</span>}
                </div>
            )}
            <div className="event-details">
                <p className="event-date">{date}</p>
                <p className="event-location">{location}</p>
                <a className="signup-button" href={form} target="_blank" rel="noopener noreferrer">
                    Sign Up
                </a>
            </div>
        </div>
    );
}

export default Hero;
