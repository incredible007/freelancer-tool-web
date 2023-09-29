import {useEffect, useRef, useState} from "react";

interface UseUpdateOrderReturn<T extends { id: number, order?: number }> {
    orderedValues: T[]
    onReorder: (arr: T[]) => void
}

export default function useUpdateOrder<T extends { id: number, order?: number }>(
    values: T[],
    onUpdate: (val: T[]) => void,
    delay?: number,
    sort?: 'asc' | 'desc'
): UseUpdateOrderReturn<T> {

    const [sortValues, setSortValues] = useState<T[]>(
        values
            .sort((a, b) => (sort ?? 'asc') === 'asc' ? (a.order ?? 0) - (b.order ?? 0) : (b.order ?? 0) - (a.order ?? 0))
    )

    const [didStartReordering, startOrdering] = useState(false)

    useEffect(() => {
        if (!didStartReordering) return
        const handler = setTimeout(() => {
            onUpdate(sortValues)
            console.log('onUpdate reorder async')
            console.log(sortValues.length)
        }, delay ?? 1_200)

        return () => {
            clearTimeout(handler)
        }
    }, [sortValues, delay])

    useEffect(() => {
        setSortValues(
            values
                .sort((a, b) => (sort ?? 'asc') === 'asc' ? (a.order ?? 0) - (b.order ?? 0) : (b.order ?? 0) - (a.order ?? 0))
        )
    }, [values])

    const onUpdateReorder = (reorderedArr: T[]) => {
        startOrdering(true)
        const update = reorderedArr.map((i, index) => ({
            ...i,
            order: index + 1
        }))
        setSortValues(update)
    }

    return {
        orderedValues: sortValues,
        onReorder: onUpdateReorder
    }
}