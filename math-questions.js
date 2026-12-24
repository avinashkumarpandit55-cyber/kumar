languageBanks.math = (() => {
  const groups = [
    ['Addition'], ['Subtraction'], ['Multiplication'], ['Division'],
    ['Mixed operations'], ['Missing numbers'], ['Fractions'],
    ['Decimals'], ['Percentages'], ['Algebra']
  ];
  function add(group, question, answer, step = 1) {
    const format = n => String(Number(n.toFixed(2)));
    const options = [answer, answer + step, answer - step, answer + 2 * step];
    groups[group].push([question, ...options.map(format)].join('|'));
  }
  for (let i = 0; i < 5; i++) {
    let a = 3 + i * 4, b = 2 + i * 3;
    add(0, a + ' + ' + b + ' = ?', a + b);
    a = 12 + i * 5; b = 2 + i * 3;
    add(1, a + ' − ' + b + ' = ?', a - b);
    a = 2 + i; b = 3 + i * 2;
    add(2, a + ' × ' + b + ' = ?', a * b);
    a = 4 + i * 2; b = 2 + i;
    add(3, (a * b) + ' ÷ ' + b + ' = ?', a);
    a = 2 + i; b = 3 + i; let c = 1 + i * 2;
    add(4, a + ' × ' + b + ' + ' + c + ' = ?', a * b + c);
    add(5, '? + ' + b + ' = ' + (a + b), a);
    b = 2 + i; a = 3 + i * 2;
    add(6, '1/' + b + ' of ' + (a * b) + ' = ?', a);
    a = 1.2 + i * 0.5; b = 0.3 + i * 0.2;
    add(7, a.toFixed(1) + ' + ' + b.toFixed(1) + ' = ?', a + b, 0.1);
    b = 10 + i * 5; a = 20 + i * 20;
    add(8, b + '% of ' + a + ' = ?', b * a / 100, 0.5);
    a = 2 + i; b = 3 + i * 2; c = 2 + i * 3;
    add(9, a + 'x + ' + b + ' = ' + (a * c + b) + '  (x = ?)', c);
  }
  return groups;
})();
