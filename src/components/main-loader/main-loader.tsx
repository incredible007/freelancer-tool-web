import React from 'react';
import VStack from "@/components/layouts/vstack/v-stack";
import classes from './main-loader.module.css'

const MainLoader = () => {

    return (
        <>
            <VStack
                gap={10}
                width={'100%'}
                height={'100%'}
                horizontalAlign={'center'}
                verticalAlign={'center'}
            >
                <img
                    src='/icons/100_px_logo.svg'
                    className={classes.loader}
                />
                <label style={{color: '#BDBDBD'}}>
                    Загрузка...
                </label>
            </VStack>
        </>
    );
};

export default MainLoader;