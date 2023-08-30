import React, {CSSProperties, FC, ReactNode, useEffect, useRef, useState} from 'react';
import classes from './sticky-header.module.css'

interface StickyHeaderProps {
    onUpdateSticky?: (value: boolean) => void
    children?: ReactNode
    top?: number
}

const StickyHeader: FC<StickyHeaderProps> = ({ children, onUpdateSticky = () => {}, top = 0 }) => {

    const [isSticky, setIsSticky] = useState(false)
    const ref = useRef<HTMLTableSectionElement>(null)

    useEffect(()=>{
        const cachedRef = ref?.current
        const observer = new IntersectionObserver(
            (entries, observer) => {
                const isSticky = entries[0]?.intersectionRatio < 1
                setIsSticky(isSticky)
                onUpdateSticky(isSticky)
            },
            { threshold: [1] }
        )

        if (cachedRef) observer.observe(cachedRef)

        return () => {
            if (cachedRef) observer.unobserve(cachedRef)
        }
    }, [ref])


    const cssStyles: CSSProperties = {
        // background: isSticky ? '#CCFBC9' : 'white',
        background: '#F2F2F2',
        filter: isSticky ? 'drop-shadow(0px 10px 20px rgba(0, 0, 0, 0.2))' : 'none',
        top: top
    }

    return (
        <thead ref={ref} style={{borderRadius: 10, overflow: 'hidden'}}>
        <tr className={classes.header} style={cssStyles}>
            { children }
        </tr>
        </thead>
    );
};

export default StickyHeader;