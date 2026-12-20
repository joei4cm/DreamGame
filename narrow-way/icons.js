const paths = {
  cross: 'M10 2h4v6h6v4h-6v10h-4V12H4V8h6z',
  back: 'M21 12H3m8-8-8 8 8 8',
  arrow: 'M2 12h19m-7-7 7 7-7 7',
  close: 'M5 5l14 14M5 19 19 5',
  menu: 'M3 5h18M3 12h18M3 19h18',
  sound: 'M3 9h4l6-5v16l-6-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',
  mute: 'M3 9h4l6-5v16l-6-5H3zM16 9l6 6m0-6-6 6',
  book: 'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15M6 9l3 1M6 13l3 1',
  bag: 'M8 5V3h8v2M4 12V9q0-4 5-4h6q5 0 5 4v10q0 3-3 3H7q-3 0-3-3zM4 9l8 4 8-4M10 13v3h4v-3M8 18v3M16 18v3',
  save: 'M4 4l14-1q4-1 4 5h-4v11H7V8Q7 4 4 4T1 8h6m11 11q0 3-3 3H5q-3 0-3-6h12q0 6 3 6M10 8h5m-5 4h5',
  sword: 'M3 21l6-6m-4-3 7 7m-5-5L17 3l5-1-1 5-11 10',
  shield: 'M3 5q6 0 9-3 3 3 9 3 0 13-9 17Q3 18 3 5zM12 6v12M8 10h8',
  eye: 'M1 12Q12-4 23 12 12 28 1 12ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  compass: 'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M16 6l-2 8-6 4 2-8z',
  bread: 'M2 14Q0 6 12 6t10 8l-1 4H3zM7 7l2 5m3-6 2 5m2-5 2 4',
  leaf: 'M3 21 15 9M6 18Q-1 7 21 3 20 23 6 18Z',
  dash: 'M3 7h6M2 12h6m-5 5h6m2-13 10 8-10 8 4-8z',
  heavy: 'M12 1 14 9 22 12 14 14 12 23 9 14 1 12 9 9zM5 4l1 2m12 12 2 2M20 4l-2 2M5 20l1-2',
  staff: 'M6 22l9-16-1-3 5-1 2 3-5 5m-6 1 4 2',
  turn: 'M3 6h17l-4-4m5 16H4l4 4M3 6v5m18 7v-5',
}
export const icon = (id) =>
  '<i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="' + paths[id] + '"/></svg></i>'
