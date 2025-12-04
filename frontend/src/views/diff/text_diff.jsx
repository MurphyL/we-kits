import React from 'react';

import {makeStyles} from '@griffel/react';

import * as monaco from 'monaco-editor';

import editorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker';
import jsonWorker from 'monaco-editor/esm/vs/language/json/json.worker?worker';
import cssWorker from 'monaco-editor/esm/vs/language/css/css.worker?worker';
import htmlWorker from 'monaco-editor/esm/vs/language/html/html.worker?worker';
import tsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker';


const useClasses = makeStyles({
    layout: { display: 'grid', gridTemplateRows: '1fr 20px', height: '100%'},
    editor: { padding: '0' },
});


self.MonacoEnvironment = {
    // 提供一个定义worker路径的全局变量
    getWorker(_, label) {
        if (label === 'json') {
            return new jsonWorker();
        }
        if (label === 'css' || label === 'scss' || label === 'less') {
            return new cssWorker();
        }
        if (label === 'html' || label === 'handlebars' || label === 'razor') {
            return new htmlWorker();
        }
        if (label === 'typescript' || label === 'javascript') {
            return new tsWorker();
        }
        // 基础功能文件， 提供了所有语言通用功能 无论使用什么语言，monaco都会去加载他
        return new editorWorker();
    },
};


export function TextDiff() {
    const classes = useClasses();
    const container = React.useRef(null);
    React.useEffect(() => {
        if (container.current?.childElementCount === 0) {
            const editor = monaco.editor.create(container.current, {
                language: 'javascript',
                theme: 'vs',
                value: 'const a = 1;\nconsole.log(a);',
                automaticLayout: true,
            });
            console.log(editor);
            window.addEventListener('resize', function() {
                console.log('窗口尺寸已改变');
            });
        }
    }, [])

    return (
        <div className={classes.layout}>
            <div className={classes.editor} ref={container} style={{width: '100%'}}></div>
            <div></div>
        </div>
    );
}