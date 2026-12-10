import Icon from "./Icon";
import { ExternalLink } from "@coolicons/react";
import { useLanguage } from '../controllers/LangController'

export default function ProjectCard
    ({ href, cover, title, desc, status }: {
        href: string;
        cover: string;
        title: string;
        desc: string;
        status: string;
    }) {


    const { t } = useLanguage();

    return (
        <div
            className="project-card"
            style={{ backgroundImage: `url(${cover})` }}
        >
            <div className="info">
                <h3>{title}</h3>
                <div className="row gap">
                    <p className="weak">{status}</p>
                </div>
                <p>{desc}</p>
                <a href={href} target="_blank" rel="noopener noreferrer">
                    {t.buttons.moreInfo}
                    <Icon icon={ExternalLink} />
                </a>
            </div>


        </div>
    );
}