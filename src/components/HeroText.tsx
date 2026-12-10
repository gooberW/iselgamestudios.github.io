export default function HeroHeadline({ headline, subtext }: {
    headline: string;
    subtext: string;
}) {

    return (
        <div className="hero-headline">
            <h1>{headline}</h1>
            <p>{subtext}</p>
        </div>
    )
}