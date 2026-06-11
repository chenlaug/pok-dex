const TYPE_COLORS: Record<string, { bg: string; text: string }> = {
  fire:     { bg: '#FF4422', text: '#fff' },
  water:    { bg: '#3399FF', text: '#fff' },
  grass:    { bg: '#77CC55', text: '#fff' },
  electric: { bg: '#FFCC33', text: '#333' },
  ice:      { bg: '#66CCFF', text: '#333' },
  fighting: { bg: '#BB5544', text: '#fff' },
  poison:   { bg: '#AA5599', text: '#fff' },
  ground:   { bg: '#DDBB55', text: '#333' },
  flying:   { bg: '#8899FF', text: '#fff' },
  psychic:  { bg: '#FF5599', text: '#fff' },
  bug:      { bg: '#AABB22', text: '#fff' },
  rock:     { bg: '#BBAA66', text: '#fff' },
  ghost:    { bg: '#6666BB', text: '#fff' },
  dragon:   { bg: '#7766EE', text: '#fff' },
  dark:     { bg: '#775544', text: '#fff' },
  steel:    { bg: '#AAAABB', text: '#fff' },
  fairy:    { bg: '#EE99EE', text: '#333' },
  normal:   { bg: '#AAAA99', text: '#fff' },
}

export function getTypeColor(type: string) {
  return TYPE_COLORS[type] ?? { bg: '#888888', text: '#fff' }
}
