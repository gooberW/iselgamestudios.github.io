import Icon from "./Icon";
import { Calendar, MapPin } from "@coolicons/react";
import { useLanguage } from "../controllers/LangController";

function isPastEvent(date: string): boolean {
    const isoDate = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
    const slashDate = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(date);
    let year: number;
    let month: number;
    let day: number;

    if (isoDate) {
        year = Number(isoDate[1]);
        month = Number(isoDate[2]);
        day = Number(isoDate[3]);
    } else if (slashDate) {
        year = Number(slashDate[3]);
        month = Number(slashDate[2]);
        day = Number(slashDate[1]);
    } else {
        throw new Error(`Formato não suportado: ${date}`);
    }

    const eventDate = new Date(year, month - 1, day);

    if (
        eventDate.getFullYear() !== year ||
        eventDate.getMonth() !== month - 1 ||
        eventDate.getDate() !== day
    ) {
        throw new Error(`Invalid event date: ${date}`);
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    eventDate.setHours(0, 0, 0, 0);
    return eventDate < today;
}

export default function EventCard
    ({ cover, title, date, guest, location, isWide }: {
        cover: string;
        title: string;
        date: string;
        guest: string;
        location: string;
        isWide?: boolean;
    }) {
    const { t } = useLanguage();
    const expired = isPastEvent(date);

    return (
        <div className={`event-card${expired ? ' expired' : ''}${isWide ? ' wide' : ''}`}>
            {expired && <span className="expired-label">{t.status.expired}</span>}
            <div className="cover">
                <img src={cover} alt={title} />
            </div>
            <h3>{title}</h3>
            <p className="guest">{guest}</p>
            <div className="row">
                <div className="date">
                    <Icon icon={Calendar} />
                    <p>{date}</p>
                </div>
                <div className="location">
                    <Icon icon={MapPin} />
                    <p>{location}</p>
                </div>
            </div>

        </div>
    );
}