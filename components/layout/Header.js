'use client'

import '@/styles/header.css'
import { usePathname } from 'next/navigation'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Header() {
    const pathname = usePathname()
    const { t } = useLanguage()


    const rootPath = pathname === '/' ? 'dashboard' : (pathname.split('/')[1] || 'dashboard')


    const title = t(rootPath) || (rootPath.charAt(0).toUpperCase() + rootPath.slice(1))

    return (
        <header className="header">
            <div className="header-title">{title}</div>
            <div className="header-actions">
                <span>{t('adminUser')}</span>
                <div className="avatar">A</div>
            </div>
        </header>
    )
}
