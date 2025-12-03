import {makeStyles} from '@griffel/react';

const useClasses = makeStyles({
    layout: { display: 'grid', gridTemplateRows: '1fr 50px 1fr', height: '100%'},
    source: { color: 'red' },
    result: { paddingLeft: '5px' },
});

/**
 * 编码与解码
 */
export default function Codec() {
    const classes = useClasses();
    return (
        <div className={classes.layout}>
            <div className={classes.source}>
                <textarea id="source" rows={10} cols={80}></textarea>
            </div>
            <div className={classes.toolbar}>222</div>
            <div className={classes.result}>222</div>
        </div>
    );
}