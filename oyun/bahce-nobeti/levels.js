// Each map shows the finished irrigation network. The matching digits turn its pipes clockwise.
const gardens = [
  {
    name: 'İlk fideler',
    layout: ['..S.', '>─┴┐', '...│', '...N'],
    turns: ['0000', '0130', '0001', '0000']
  },
  {
    name: 'İki sıra',
    layout: ['.E┐..', '..│.S', '>─┴─┤', '.S..│', '.└──┘'],
    turns: ['00300', '00000', '00312', '00000', '03101']
  },
  {
    name: 'Kırık patika',
    layout: ['>─┬┐.', '.S│└┐', '.└┼W│', '.┌┘.│', '.N.E┘'],
    turns: ['00120', '00130', '03001', '02100', '00002']
  },
  {
    name: 'Gece sulaması',
    layout: ['.E┐...', '..├─┬W', 'E┬┘.└W', '>┼─┬─┐', '.├┬┼─┘', '.└┴┴─W'],
    turns: ['002000', '003130', '021020', '001303', '032011', '013210']
  }
];
