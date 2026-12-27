(function (wp) {
    const { registerBlockType } = wp.blocks;
    const { createElement: el } = wp.element;
    const { RichText, useBlockProps } = wp.blockEditor;

    // Block-selector icon: a miniature of the block itself (yellow box, black
    // border, evenly weighted text lines). Explicit fills keep it full-color.
    const bar = (y, width, height) =>
        el('rect', { x: 5, y, width, height, fill: '#000' });

    const icon = el(
        'svg',
        { xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 24 24', width: 24, height: 24 },
        el('rect', { x: 2, y: 3, width: 20, height: 18, fill: '#ffd703', stroke: '#000', strokeWidth: 2 }),
        bar(6, 10, 1.5),
        bar(9.5, 14, 1.5),
        bar(13, 14, 1.5),
        bar(16.5, 8, 1.5)
    );

    const attributes = {
        scoring: { type: 'string', default: '' },
        scoringDescription: { type: 'string', default: '' },
        moralityDescription: { type: 'string', default: '' },
    };

    // Markup is shared by edit and save apart from the editable fields.
    // All styling lives in style.css: inline styles get altered by WordPress's
    // KSES filter on save, which makes the stored HTML differ from save().
    function save({ attributes }) {
        return el(
            'div',
            useBlockProps.save({ className: 'cgr-scoring-block' }),
            el('p', { className: 'cgr-scoring-heading' },
                el('strong', {}, 'Scoring: '),
                el('strong', {}, el('span', {}, attributes.scoring || '##')),
                el('strong', {}, el('span', {}, '%'))
            ),
            el('p', {},
                el(RichText.Content, {
                    tagName: 'span',
                    value: attributes.scoringDescription || 'Category: #/5',
                })
            ),
            el('p', { className: 'cgr-scoring-heading' },
                el('strong', {}, 'Morality/Parental Warnings')
            ),
            el('p', {},
                el(RichText.Content, {
                    tagName: 'span',
                    value: attributes.moralityDescription || 'Violence, Sex/Nudity, Magic/Occult, Language, etc.',
                })
            )
        );
    }

    // The pre-1.4 save() output, so existing posts migrate silently.
    // Variants cover posts where KSES stripped some inline style properties.
    function legacySave(extraStyle) {
        return ({ attributes }) => {
            const heading = { style: { fontSize: '20px' } };
            return el(
                'div',
                {
                    style: Object.assign({}, extraStyle, {
                        border: '3px solid black',
                        padding: '0px 20px',
                        backgroundColor: '#ffd703',
                    }),
                },
                el('p', heading,
                    el('strong', {}, 'Scoring: '),
                    el('strong', {}, el('span', {}, attributes.scoring || '##')),
                    el('strong', {}, el('span', {}, '%'))
                ),
                el('p', {},
                    el(RichText.Content, {
                        tagName: 'span',
                        value: attributes.scoringDescription || 'Category: #/5',
                    })
                ),
                el('p', heading, el('strong', {}, 'Morality/Parental Warnings')),
                el('p', {},
                    el(RichText.Content, {
                        tagName: 'span',
                        value: attributes.moralityDescription || 'Violence, Sex/Nudity, Magic/Occult, Language, etc.',
                    })
                )
            );
        };
    }

    const legacy = (extraStyle) => ({ attributes, save: legacySave(extraStyle) });

    registerBlockType('custom/morality-warnings-block', {
        title: 'CGR Scoring & Morality Warnings',
        icon,
        category: 'common',
        attributes,
        edit: ({ attributes, setAttributes }) => el(
            'div',
            useBlockProps({ className: 'cgr-scoring-block' }),
            el('p', { className: 'cgr-scoring-heading' },
                el('strong', {}, 'Scoring: '),
                el('strong', {},
                    el(RichText, {
                        tagName: 'span',
                        value: attributes.scoring,
                        onChange: (value) => setAttributes({ scoring: value }),
                        placeholder: '##',
                    })
                ),
                el('strong', {}, el('span', {}, '%'))
            ),
            el('p', {},
                el(RichText, {
                    tagName: 'span',
                    value: attributes.scoringDescription,
                    onChange: (value) => setAttributes({ scoringDescription: value }),
                    placeholder: 'Category: #/5',
                })
            ),
            el('p', { className: 'cgr-scoring-heading' },
                el('strong', {}, 'Morality/Parental Warnings')
            ),
            el('p', {},
                el(RichText, {
                    tagName: 'span',
                    value: attributes.moralityDescription,
                    onChange: (value) => setAttributes({ moralityDescription: value }),
                    placeholder: 'Violence, Sex/Nudity, Magic/Occult, Language, etc.',
                })
            )
        ),
        save,
        deprecated: [
            legacy({ whiteSpace: 'normal', wordWrap: 'break-word' }),
            legacy({ whiteSpace: 'normal' }),
            legacy({}),
        ],
    });
})(window.wp);