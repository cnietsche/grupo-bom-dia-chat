const COLORS = [
    '#e63946',
    '#2a9d8f',
    '#e9c46a',
    '#264653',
    '#f4a261',
    '#8338ec',
    '#3a86ff',
    '#ff006e',
    '#06d6a0',
    '#118ab2',
    '#ef476f',
    '#073b4c',
];
export function colorForUser(userName) {
    let hash = 0;
    for (let i = 0; i < userName.length; i++) {
        hash = userName.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % COLORS.length;
    return COLORS[index];
}
