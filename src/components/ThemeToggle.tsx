import { useTheme } from '../controllers/ThemeController'

import { Sun, Moon } from '@coolicons/react'
import Icon from './Icon'
import { useLanguage } from '../controllers/LangController'

export default function ThemeToggle() {

    const { darkMode, toggleTheme } = useTheme()
    const { t } = useLanguage()
    const ThemeIcon = darkMode ? Sun : Moon
    const label = darkMode ? t.controls.lightTheme : t.controls.darkTheme

    return (
        <div className="row align-center gap-sm ml-auto">
            <button
                type="button"
                className="round"
                onClick={toggleTheme}
                title={label}
                aria-label={label}
            >
                <Icon icon={ThemeIcon} />
            </button>
        </div>
    )
}
