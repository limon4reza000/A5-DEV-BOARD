const colors = [
  '#89CFF0',
  '#CCCCFF',
  '#FFB6C1',
  '#FFFDD0',
  '#9FE2BF',
  '#CCCCFF	',
  '#FDEEF4',
  '#6082B6',
  '#F4F7FF',
];

let i = 0;

document.getElementById('theme-btn')
  .addEventListener('click', function() {

    // change background
    document.body.style.backgroundColor = colors[i];

    // move to next color
    i++;

    // reset when end reached
    if (i === colors.length) {
      i = 0;
    }
  });
