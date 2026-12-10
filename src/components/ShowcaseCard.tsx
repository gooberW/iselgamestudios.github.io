export default function ShowcaseCard(
    { cover, href }:
        { cover: string; href: string }) {
    return (
        <a className="showcase-card"
            href={href} target="_blank" rel="noopener noreferrer">
                <img src={cover} alt="Gamer Cover" />
        </a>

    );
}