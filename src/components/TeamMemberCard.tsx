import { ExternalLink } from "@coolicons/react"
import Icon from "./Icon"

export default function TeamMemberCard(
    { name, role, photo, href }:
        {
            name: string,
            role: string,
            photo: string,
            href: string
        }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="team-member-card">
            <div className="photo">
                <img src={photo} />
            </div>
            <div className="row">
                <div className="column">
                    <p className="name">{name}</p>
                    <p className="role">{role}</p>
                </div>
                <Icon icon={ExternalLink}/>
            </div>
        </a>
    )
}