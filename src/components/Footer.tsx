import Icon from './Icon'
import { ExternalLink, Instagram, Linkedin, Youtube } from '@coolicons/react'

import { useTheme } from "../controllers/ThemeController";
import { useLanguage } from "../controllers/LangController";

import logo from '../assets/IGS_Logo_black.svg'
import logoDark from '../assets/IGS_Logo_white.png'

export default function Footer() {
    const { darkMode } = useTheme();
    const { t } = useLanguage();

    return (
        <footer className="footer">
            <div className="logo">
                <img src={darkMode ? logoDark : logo} alt="IGS" />
            </div>
            <div className="row">
                <div className="join-us">
                    <h2>{t.footer.joinUs}</h2>
                    <p>{t.footer.joinText}</p>
                    <a href='https://forms.gle/JL4B5uN6mMXcCF6QA' target='blank'>Go! <Icon icon={ExternalLink} /></a>
                </div>

                <ul>
                    <p>{t.footer.resources}</p>
                    <li><a href="https://www.isel.pt" target="_blank" rel="noopener noreferrer">ISEL</a></li>
                    <li><a href="https://www.ipl.pt" target="_blank" rel="noopener noreferrer">IPL</a></li>
                    <li><a href="public/regulamento-interno-igs.pdf" target="_blank" rel="noopener noreferrer">{t.footer.internalReg}</a></li>
                </ul>
                <ul>
                    <p>{t.footer.socials}</p>
                    <li><a href="https://www.instagram.com/isel_game_studios/" target="_blank" rel="noopener noreferrer"><Icon icon={Instagram} /> Instagram</a></li>
                    <li><a href="https://www.linkedin.com/company/isel-game-studios/" target="_blank" rel="noopener noreferrer"><Icon icon={Linkedin} /> LinkedIn</a></li>
                    <li><a href="https://youtube.com/@ISELGameStudios" target="_blank" rel="noopener noreferrer"><Icon icon={Youtube} /> YouTube</a></li>
                </ul>
                <ul>
                    <p>{t.footer.contactUs}</p>
                    <li><a href="mailto:gamestudios@isel.pt">gamestudios@isel.pt</a></li>
                </ul>
            </div>
        </footer>
    )
}