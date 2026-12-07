// What one place's gamepad holds now, in words: its buttons held and its sticks pushed.
export function describe(pad, labels) {
  const held = pad.buttons.flatMap((button, index) => (button.pressed ? [labels[index] ?? 'B' + index] : []));
  const axes = pad.axes.map((value) => value.toFixed(1)).join(' ');
  return (held.length ? held.join(' ') : 'nothing held') + ' · axes ' + axes;
}
