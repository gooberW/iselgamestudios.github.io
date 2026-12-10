import { useLanguage } from '../controllers/LangController'
import './about-us.css'
import teamData from '../data/team.json'
import TeamMemberCard from '../components/TeamMemberCard'
import Icon from '../components/Icon'
import { Download } from '@coolicons/react'

export default function AboutUs() {
    const { language, t } = useLanguage()

    return (
        <main className="about-page">
            <div className="intro">
                <h3>{t.aboutPage.weAre}</h3>
                <h1>ISEL Game Studios</h1>
                <p>{t.aboutPage.intro}</p>
            </div>

            <section id="team">
                <div className="row header">
                    <h2>{t.aboutPage.team}</h2>
                </div>

                <div className="grid">
                    {teamData.map((member) => (
                        <TeamMemberCard
                            key={member.name}
                            name={member.name}
                            role={language === 'pt' ? member.rolePT : member.roleEN}
                            photo={member.photo}
                            href={member.href}
                        />
                    ))}
                </div>
            </section>

            <section id="brand-assets">
                <div className="row header">
                    <h2>Brand Assets</h2>
                    <button id="downloadAssets"><Icon icon={Download}></Icon>{t.aboutPage.download}</button>

                </div>
            </section>
        </main>
    )
}