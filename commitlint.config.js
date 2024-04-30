module.exports = { 
    extends: ['@commitlint/config-conventional'],
    rules: {
        'scope-enum': [2, 'always', ['core', 'react-data-visualizations', 'react-configurable-single-line-diagram']],
        'type-enum': [2, 'always', ['feat', 'fix', 'docs', 'chore', 'style', 'refactor', 'test', 'revert']]
    }
}