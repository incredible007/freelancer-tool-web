import '@/styles/globals.css'
import type { AppProps } from 'next/app'
import AppLayout from "@/common/app-layout/app-layout";

export default function App({ Component, pageProps }: AppProps) {

    return(
        <>
            <AppLayout>
                <Component {...pageProps} />
            </AppLayout>
        </>
    )
}
