'use client'

import { useRouter } from "next/navigation"

const Home = () => {
    const router = useRouter()
    return <>
        <h1 onClick={() => router.push('/AdminPanel/About')}>
            About page
        </h1>
        <h1 onClick={() => router.push('/AdminPanel/Auth')}>
            Auth page
        </h1>
        <h1 onClick={() => router.push('/AdminPanel/Infromation')}>
            infromation page
        </h1>
        <h1 onClick={() => router.push('/AdminPanel/Input')}>
            input page
        </h1>
        <h1 onClick={() => router.push('/AdminPanel/Headline')}>
            headline  page
        </h1>
        <h1 onClick={() => router.push('/AdminPanel/Message')}>
            Message  page
        </h1>
        <h1 onClick={() => router.push('/AdminPanel/skill')}>
            skill  page
        </h1>
        <h1 onClick={() => router.push('/AdminPanel/project')}>
            project  page
        </h1>
    </>
}

export default Home