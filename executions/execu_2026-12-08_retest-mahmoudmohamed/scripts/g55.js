const s=S('ndc-staging-owner');const g=(await s('GET','/salesiq/desk-integration/kb-sync')).j.data;return {mappings:JSON.stringify(g.mappings).slice(0,600),runs:JSON.stringify(g.runs).slice(0,500)};
