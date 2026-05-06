const school = {
  name: 'Hepan Azure High',
  'average class size': 24,
  mascot: 'dragon'
};

document.getElementById('result').innerHTML = `${school.name} has an average class size of ${school['average class size']} and their mascot is a ${school.mascot}`;

