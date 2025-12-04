import {Outlet} from "react-router";

import {makeStyles} from '@griffel/react';

const useLayoutClasses = makeStyles({
    layout: {display: 'grid', gridTemplateRows: '30px 1fr', height: '100%'},
});


export function Layout(props) {
    const classes = useLayoutClasses();
    return (
        <div className={classes.layout}>
            <div></div>
            <Outlet/>
        </div>
    );
}