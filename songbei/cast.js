// Shared by story staging and the rotatable menu portraits. Variant controls
// stature, face, clothing and hair. Role selects the winter uniform.
export const witnesses = [
  [9, 5],
  [8, 4],
  [11, 3],
  [2, 4],
  [7, 3],
  [4, 4],
  [12, 3],
  [5, 5],
]
export const portraits = [...[0, 1, 2].map((role) => [0, role]), ...[3, 0, 1, 2, 7].map((i) => witnesses[i])]
export const witnessNames = ['宋晓梅', '话务员小乔', '小孟', '卢师傅', '赵丹']
