import './globals.css'
import localFont from 'next/font/local'
import SmoothScroll from '@/components/effects/SmoothScroll'
import Cursor from '@/components/effects/Cursor'
import Torch from '@/components/effects/Torch'

// Fonts are self-hosted (latin variable subsets from Fontsource, OFL-1.1) so the
// build never has to download them from Google Fonts.
const inter = localFont({
    src: './fonts/inter-latin-wght-normal.woff2',
    display: 'swap',
    variable: '--font-inter',
    weight: '100 900',
    style: 'normal',
})

const fraunces = localFont({
    src: [
        { path: './fonts/fraunces-latin-opsz-normal.woff2', weight: '100 900', style: 'normal' },
        { path: './fonts/fraunces-latin-opsz-italic.woff2', weight: '100 900', style: 'italic' },
    ],
    display: 'swap',
    variable: '--font-fraunces',
})

const jetbrains = localFont({
    src: './fonts/jetbrains-mono-latin-wght-normal.woff2',
    display: 'swap',
    variable: '--font-mono',
    weight: '100 800',
    style: 'normal',
})

const SITE_URL = 'https://www.diversifydigitalglobal.online'
const TITLE = 'Diversify Digital Global — Software Engineering, Cloud & Digital Growth'
const DESCRIPTION =
    'Diversify Digital Global builds and scales software — web platforms, mobile apps, cloud infrastructure and AI products — backed by SEO and digital marketing.'

export const metadata = {
    metadataBase: new URL(SITE_URL),
    title: { default: TITLE, template: '%s · Diversify Digital Global' },
    description: DESCRIPTION,
    applicationName: 'Diversify Digital Global',
    keywords: ['software development', 'web development', 'app development', 'cloud infrastructure', 'AI solutions', 'SEO services', 'digital marketing agency'],
    authors: [{ name: 'Diversify Digital Global' }],
    creator: 'Diversify Digital Global',
    publisher: 'Diversify Digital Global',
    alternates: { canonical: SITE_URL },
    openGraph: { type: 'website', url: SITE_URL, siteName: 'Diversify Digital Global', title: TITLE, description: DESCRIPTION, locale: 'en_US' },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, creator: '@diversifydigital' },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
    category: 'business',
    icons: {
        icon: '/.well-known/appspecific/logo.png',
        shortcut: '/.well-known/appspecific/logo.png',
        apple: '/.well-known/appspecific/logo.png',
    },
}

export const viewport = {
    themeColor: '#100b20',
    width: 'device-width',
    initialScale: 1,
}

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${inter.variable} ${fraunces.variable} ${jetbrains.variable}`}>
            <head>
                <link rel="preconnect" href="https://images.unsplash.com" />
                <link rel="dns-prefetch" href="https://images.unsplash.com" />            </head>
            <body>
                <Torch />
                <Cursor />
                <SmoothScroll>{children}</SmoothScroll>
            </body>
        </html>
    )
}
