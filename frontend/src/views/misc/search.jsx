import {makeStyles} from '@griffel/react';

const useClasses = makeStyles({
    layout: { display: 'grid', gridTemplateRows: '50px 1fr', height: '100%'},
    header: { background: 'red' },
});


export default function Search() {
    const classes = useClasses();
    return (
        <div className={classes.layout}>
            <div className={classes.header}>
                <input/>
            </div>
        </div>
    );
}