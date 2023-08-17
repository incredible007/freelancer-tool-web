import React, {FC, ReactNode} from 'react';
import styles from './v-stack.module.css'

interface VStackProps {
    gap?: number | string
    verticalAlign?: string | 'flex-start' | 'center' | 'space-between' | 'space-around'
    horizontalAlign?: string | 'flex-start' | 'center' | 'flex-end'
    children?: ReactNode
    width?: number | string
    height?: number | string
    padding?: number | string
    maxWidth?: number | string
    minHeight?: number | string
    minWidth?: number | string
    maxHeight?: number | string
    overflow?: 'visible' | 'hidden'
    backgroundColor?: string
    flexWrap?: 'wrap' | 'nowrap' | 'wrap-reverse' | 'revert'
    position?: 'absolute' | 'relative'
    top?: number
    bottom?: number
    left?: number
    right?: number
    zIndex?: number
    borderWidth?: string
    borderRadius?: string
    borderColor?: string
    borderStyle?: 'solid' | string
    onMouseClick?: () => void
}

const VStack: FC<VStackProps> = ({
                                     overflow= 'visible' ,
                                     gap,
                                     horizontalAlign,
                                     verticalAlign,
                                     children,
                                     width,
                                     height,
                                     padding,
                                     maxHeight,
                                     maxWidth,
                                     backgroundColor,
                                     flexWrap= 'wrap',
                                     minHeight,
                                     minWidth,
                                     position,
                                     borderWidth,
                                     borderRadius,
                                     borderColor,
                                     borderStyle,
                                     top,
                                     bottom,
                                     left,
                                     right ,
                                     onMouseClick,
                                     zIndex
                                 }) => {
    return (
        <>
            <div
                style={{ width, height, maxWidth, maxHeight, overflow, backgroundColor, minHeight, minWidth, position, borderWidth, borderRadius, borderColor, borderStyle, top, bottom, left, right, zIndex }}
                className={styles.wrapper}
                onClick={onMouseClick}
            >
                <div
                    style={{ gap, alignItems: horizontalAlign, justifyContent: verticalAlign, padding, flexWrap }} className={styles.root}
                >
                    {children}
                </div>
            </div>
        </>
    );
};

export default VStack;