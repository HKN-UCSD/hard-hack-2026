import { useEffect, useState } from 'react'
import { Link } from "react-router-dom"
import MLHBanner from "./MLHBanner.jsx";
import siteConfig from "../config/siteConfig.js";
import { SponsorSpotlightEnable } from "../SponsorSpotlight.jsx";

function Navbar({ logoSrc }) {
    const [menuOpen, setMenuOpen] = useState(false)
    const [navSlideOut, setNavSlideOut] = useState(false);
    const [showBanner, setShowBanner] = useState(false);

    // Only navbar if not in hamburger mode (desktop)
    useEffect(() => {
        const isMobile = window.innerWidth <= 768;
        if (!isMobile) {
            setNavSlideOut(true);
            const timer = setTimeout(() => setShowBanner(true), 1300); // 0.5s delay + 0.8s animation
            return () => clearTimeout(timer);
        } else {
            setShowBanner(true);
        }
    }, []);

    return (
        <>
            <MLHBanner
                trigger={showBanner}
                imgSrc="https://logged-assets.s3.amazonaws.com/trust-badge/2027/mlh-trust-badge-2027-gray.svg"
                imgAlt="Major League Hacking 2027 Hackathon Season"
                href="https://mlh.io/na?utm_source=na-hackathon&utm_medium=TrustBadge&utm_campaign=2027-season&utm_content=gray"
            />

            <nav className="navbar">
                <div className="navbar-logo">
                    <Link className="nav-wordmark" to="/" onClick={() => setMenuOpen(false)}>{logoSrc ? <img src={logoSrc} alt="HARD Hack" /> : "HARD HACK"}</Link>
                </div>

                <button
                    className="hamburger"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    ☰
                </button>

                <div
                    className={`navbar-links ${menuOpen ? "open" : ""}${navSlideOut ? " navbar-links-slide-out" : ""}`}
                    style={showBanner ? { transform: 'translateX(0)' } : {}}
                >
                    <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
                    <Link to={siteConfig.scheduleUrl} onClick={() => setMenuOpen(false)}>
                        Schedule
                    </Link>
                    <Link to="/past-projects" onClick={() => setMenuOpen(false)}>
                        Past Projects
                    </Link>
                    {SponsorSpotlightEnable && (<Link to="/sponsor-spotlight" onClick={() => setMenuOpen(false)}> Sponsor Spotlight </Link>)}
                    <Link to="mailto:ucsd.hard.hack@gmail.com" onClick={() => setMenuOpen(false)}>
                        Contact
                    </Link>    
                </div>
            </nav>
        </>
    );
}

export default Navbar;