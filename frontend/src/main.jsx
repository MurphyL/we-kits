import React from 'react';
import {createRoot} from 'react-dom/client';
import {RouterProvider} from 'react-router/dom';
import {FluentProvider, webLightTheme} from '@fluentui/react-components';

import router from "./router";

import './style.css';

const container = document.getElementById('root')

webLightTheme.colorNeutralBackground1 = '#fafafa';

createRoot(container).render(
    <React.StrictMode>
        <FluentProvider theme={webLightTheme} style={{height: '100vh'}}>
            <RouterProvider router={router}/>
        </FluentProvider>
    </React.StrictMode>
)
