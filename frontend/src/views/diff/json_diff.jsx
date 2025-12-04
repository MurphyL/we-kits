import {makeStyles} from '@griffel/react';

const useClasses = makeStyles({
    layout: { display: 'grid', gridTemplateRows: '1fr 50px 1fr'},
});

export function JsonDiff() {
    const classes = useClasses();
    return (
        <div className={classes.layout}></div>
    );
}