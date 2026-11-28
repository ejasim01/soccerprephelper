// Example rules, not AI. Replace with independently researched guidance.
const ageTips = {8:'Keep practice playful and focus on basic ball control.',11:'Build consistency and practice making decisions with the ball.',14:'Practice game awareness and position-specific technique.'};
const positions = {
  goalkeeper:['Ready position and footwork','Safe catching technique','Accurate distribution'],
  defender:['Defensive positioning','Controlled tackling technique with a coach','Passing out of defense'],
  midfielder:['Scanning before receiving','First touch and passing','Moving into open space'],
  forward:['Finishing technique','Movement off the ball','Dribbling and first touch']
};
document.getElementById('planner').addEventListener('submit', event => {
  event.preventDefault();
  const age = document.getElementById('age').value;
  const position = document.getElementById('position').value;
  if (!ageTips[age] || !positions[position]) return;
  document.getElementById('result-title').textContent = 'Your focus: ' + position;
  document.getElementById('age-tip').textContent = ageTips[age];
  const list = document.getElementById('skills');
  list.replaceChildren(...positions[position].map(skill => {const li = document.createElement('li'); li.textContent = skill; return li;}));
  document.getElementById('videos').href = 'https://www.youtube.com/results?search_query=' + encodeURIComponent('youth soccer ' + position + ' training age ' + age);
  document.getElementById('results').hidden = false;
});
