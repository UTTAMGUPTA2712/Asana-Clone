/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { ReactNode, useState } from 'react';

interface DraggableProps<T> {
    children: ReactNode;
    data: T[];
    onDragEnd: (result: T[]) => void;
}

export const Draggable = <T,>({ children, data, onDragEnd }: DraggableProps<T>) => {
    const [draggingIndex, setDraggingIndex] = useState<number | null>(null);
    const [potentialData, setPotentialData] = useState<T[]>(data);

    const handleDragStart = (index: number) => {
        setDraggingIndex(index);
    };

const handleDragEnter = (index: number) => {
    if (draggingIndex === null) return;
    const newData = [...potentialData];
    const draggingItem = newData[draggingIndex];
    newData.splice(draggingIndex, 1); // Remove the dragging item from its original position
    newData.splice(index, 0, draggingItem); // Insert the dragging item at the new position
    setPotentialData(newData);
};

    const handleDragEnd = () => {
        if (draggingIndex !== null) {
            onDragEnd(potentialData);
        }
        setDraggingIndex(null);
    };

    return (
        <>
            {React.Children.map(children, (child, index) =>
                React.cloneElement(child as React.ReactElement<any>, {
                    draggable: true,
                    onDragStart: () => handleDragStart(index),
                    onDragEnter: () => handleDragEnter(index),
                    onDragEnd: handleDragEnd,
                })
            )}
        </>
    );
};