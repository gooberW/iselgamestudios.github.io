import ThemeToggle from "./ThemeToggle";
import { useTheme } from "../controllers/ThemeController";
import { useLanguage } from "../controllers/LangController";
import { Link } from "react-router-dom";
import { useState } from "react";

import logo from '../assets/IGS_Icon_black.svg'
import logoDark from '../assets/IGS_Icon_white.png'

export default function Navbar() {
    const { darkMode } = useTheme()
    const { language, setLanguage, t } = useLanguage()
    const [menuOpen, setMenuOpen] = useState(false)

    const closeMenu = () => setMenuOpen(false)

    return (
        <nav className="navbar transparent">
            <Link to="/#hero" className="logo">
                <img src={darkMode ? logoDark : logo} alt="IGS" />
            </Link>
            <button
                type="button"
                className="menu-toggle"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
            >
                <span />
                <span />
                <span />
            </button>
            <ul className={`nav-links${menuOpen ? " is-open" : ""}`}>
                <li><Link to="/#events" onClick={closeMenu}>{t.sections.events}</Link></li>
                <li><Link to="/#projects" onClick={closeMenu}>{t.sections.projects}</Link></li>
                <li><Link to="/#game-jams" onClick={closeMenu}>{t.sections.gameJams}</Link></li>
                <li><Link to="/about-us" onClick={closeMenu}>{t.sections.aboutUs}</Link></li>
            </ul>
            <div className="row gap">
                <div className="lang-btns">
                    {(['pt', 'en'] as const).map((option) => (
                        <a
                            key={option}
                            href={`#${option}`}
                            role="button"
                            className={language === option ? 'active' : undefined}
                            aria-pressed={language === option}
                            onClick={(event) => {
                                event.preventDefault()
                                setLanguage(option)
                            }}
                        >
                            {option.toUpperCase()}
                        </a>
                    ))}
                </div>
                <ThemeToggle />
            </div>

        </nav>
    );
}