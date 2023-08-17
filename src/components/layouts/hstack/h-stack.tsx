import React, {FC, ReactNode} from 'react';
import styles from './h-stack.module.css'

interface HStackProps {
    gap?: number | string
    verticalAlign?: string | 'center'
    horizontalAlign?: string | 'space-between' | 'space-around' | 'center'
    children?: ReactNode
    width?: number | string
    maxWidth?: number | string
    minWidth?: number | string
    height?: number | string
    minHeight?: number | string
    maxHeight?: number | string
    overflow?: 'hidden' | 'visible'
    padding?: number | string
    backgroundColor?: string
    flexWrap?: 'wrap' | 'nowrap' | 'wrap-reverse' | 'revert'
    position?: 'absolute' | 'relative'
    borderWidth?: string
    borderRadius?: string
    borderColor?: string
    onMouseClick?: () => void
}

const HStack: FC<HStackProps> = ({
                                     gap,
                                     height,
                                     maxHeight,
                                     maxWidth,
                                     width,
                                     horizontalAlign,
                                     verticalAlign,
                                     overflow = 'visible',
                                     children,
                                     backgroundColor,
                                     padding,
                                     minWidth,
                                     minHeight,
                                     flexWrap = 'wrap',
                                     position,
                                     borderWidth,
                                     borderRadius,
                                     borderColor,
                                     onMouseClick
                                 }) => {
    return (
        <>
            <div
                style={{ width, height, maxWidth, maxHeight, overflow, backgroundColor, minWidth, minHeight, position, borderWidth, borderRadius, borderColor }}
                className={styles.wrapper}
                onClick={onMouseClick}
            >
                <div
                    style={{ gap, alignItems: verticalAlign, justifyContent: horizontalAlign, padding, flexWrap }} className={styles.root}
                >
                    {children}
                </div>
            </div>
        </>
    );
};

export default HStack;