'use strict';

const fs = require('fs');
const path = require('path');

const fontRoot = path.join(
  path.dirname(require.resolve('@mathjax/mathjax-newcm-font/package.json')),
  'chtml'
);

function collectFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const sourcePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      return collectFiles(sourcePath);
    }

    const relativePath = path.relative(fontRoot, sourcePath).split(path.sep).join('/');
    return [{
      path: path.posix.join('lib/@mathjax/mathjax-newcm-font/chtml', relativePath),
      data: fs.readFileSync(sourcePath)
    }];
  });
}

hexo.extend.generator.register('mathjax-fonts', () => collectFiles(fontRoot));
