import {useRef, useState} from "react";
import Leads from "@/pages/leads";

export default function Home() {

    const [searchSearchValue, setSearchSearchValue] = useState('')
    const inputRef = useRef<HTMLInputElement>(null)

    return (
        <>
            <Leads/>
        </>
    )
}
