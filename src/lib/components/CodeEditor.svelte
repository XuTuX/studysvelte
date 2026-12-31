<script>
  import { onMount } from 'svelte';
  import { basicSetup } from 'codemirror';
  import { EditorState } from '@codemirror/state';
  import { EditorView, keymap } from '@codemirror/view';
  import { css } from '@codemirror/lang-css';
  import { svelte } from '@replit/codemirror-lang-svelte';
  import { HighlightStyle, indentUnit, syntaxHighlighting } from '@codemirror/language';
  import { tags } from '@lezer/highlight';
  import { indentWithTab } from '@codemirror/commands';

  let {
    value = $bindable(''),
    onchange = () => {},
    ariaLabel = '코드 입력',
    language = 'css',
  } = $props();

  let host;
  let editor = null;

  const editorTheme = EditorView.theme(
    {
      '&': {
        height: '100%',
        backgroundColor: '#1c1b18',
        color: '#f6f1e7',
        fontSize: '15px',
      },
      '.cm-scroller': {
        fontFamily: '"JetBrains Mono Variable", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
        lineHeight: '1.8',
        padding: '10px 0',
        overflow: 'auto',
      },
      '.cm-content': {
        caretColor: '#ff8a6b',
        padding: '6px 0',
      },
      '.cm-line': {
        padding: '0 14px 0 6px',
      },
      '.cm-gutters': {
        backgroundColor: '#1c1b18',
        color: '#625d54',
        border: 'none',
        paddingRight: '4px',
      },
      '.cm-lineNumbers .cm-gutterElement': {
        padding: '0 12px 0 16px',
        minWidth: '40px',
      },
      '.cm-activeLine': {
        backgroundColor: 'rgba(255, 255, 255, 0.035)',
      },
      '.cm-activeLineGutter': {
        backgroundColor: 'transparent',
        color: '#b7b0a4',
      },
      '.cm-cursor, .cm-dropCursor': {
        borderLeftColor: '#ff8a6b',
        borderLeftWidth: '2px',
      },
      '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection': {
        backgroundColor: 'rgba(255, 101, 66, 0.28) !important',
      },
      '.cm-matchingBracket': {
        backgroundColor: 'rgba(243, 199, 79, 0.22)',
        outline: '1px solid rgba(243, 199, 79, 0.4)',
      },
      '.cm-foldGutter .cm-gutterElement': {
        color: '#6d675d',
      },
      '.cm-tooltip': {
        backgroundColor: '#2a2824',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        color: '#f6f1e7',
        borderRadius: '10px',
        overflow: 'hidden',
      },
      '.cm-tooltip-autocomplete > ul': {
        fontFamily: '"JetBrains Mono Variable", ui-monospace, monospace',
        fontSize: '13px',
      },
      '.cm-tooltip-autocomplete > ul > li[aria-selected]': {
        backgroundColor: '#ff6542',
        color: '#1c1b18',
      },
      '.cm-panels': {
        backgroundColor: '#24221e',
        color: '#f6f1e7',
        borderColor: 'rgba(255, 255, 255, 0.1)',
      },
      '.cm-textfield': {
        backgroundColor: '#171613',
        border: '1px solid rgba(255, 255, 255, 0.16)',
        borderRadius: '7px',
        color: '#f6f1e7',
      },
      '.cm-button': {
        backgroundImage: 'none',
        backgroundColor: '#34312b',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderRadius: '7px',
        color: '#f6f1e7',
        cursor: 'pointer',
      },
      '.cm-searchMatch': {
        backgroundColor: 'rgba(243, 199, 79, 0.28)',
        outline: '1px solid rgba(243, 199, 79, 0.55)',
      },
      '.cm-searchMatch.cm-searchMatch-selected': {
        backgroundColor: 'rgba(255, 101, 66, 0.42)',
      },
      '.cm-panel.cm-search': {
        padding: '8px 12px',
      },
      '.cm-panel.cm-search label': {
        fontSize: '13px',
      },
    },
    { dark: true },
  );

  const editorHighlight = HighlightStyle.define([
    { tag: tags.comment, color: '#807a6f', fontStyle: 'italic' },
    { tag: [tags.keyword, tags.atom], color: '#ff9f85' },
    { tag: tags.propertyName, color: '#f6d27a' },
    { tag: [tags.className, tags.tagName], color: '#ffb39b' },
    { tag: [tags.attributeValue, tags.string, tags.color], color: '#b9d8c5' },
    { tag: [tags.number, tags.unit], color: '#9fc4ef' },
    { tag: [tags.operator, tags.punctuation, tags.separator], color: '#a39c91' },
    { tag: [tags.brace, tags.squareBracket, tags.paren], color: '#cec7bb' },
    { tag: tags.variableName, color: '#f6f1e7' },
    { tag: tags.invalid, color: '#ff7a6e', textDecoration: 'underline wavy' },
  ]);

  onMount(() => {
    editor = new EditorView({
      state: EditorState.create({
        doc: value,
        extensions: [
          basicSetup,
          language === 'svelte' ? svelte() : css(),
          indentUnit.of('  '),
          keymap.of([indentWithTab]),
          EditorView.lineWrapping,
          EditorView.contentAttributes.of({
            'aria-label': ariaLabel,
            spellcheck: 'false',
            autocapitalize: 'off',
            autocorrect: 'off',
          }),
          editorTheme,
          syntaxHighlighting(editorHighlight),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) {
              const nextValue = update.state.doc.toString();
              value = nextValue;
              onchange(nextValue);
            }
          }),
        ],
      }),
      parent: host,
    });

    return () => {
      editor?.destroy();
      editor = null;
    };
  });

  $effect(() => {
    const nextValue = value;
    if (editor && editor.state.doc.toString() !== nextValue) {
      editor.dispatch({
        changes: { from: 0, to: editor.state.doc.length, insert: nextValue },
      });
    }
  });
</script>

<div class="code-editor" bind:this={host}></div>

<style>
  .code-editor {
    width: 100%;
    height: 100%;
    min-height: 0;
    background: #1c1b18;
  }

  .code-editor :global(.cm-editor) {
    height: 100%;
  }

  .code-editor :global(.cm-editor.cm-focused) {
    outline: none;
  }

  .code-editor :global(.cm-scroller) {
    min-height: 0;
  }
</style>
