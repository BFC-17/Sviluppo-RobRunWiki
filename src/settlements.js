// Odd rows on the client grid sit half a column to the right, including negative rows.
function column([x, y]) {
  return x + Math.abs(y % 2) / 2;
}

function adjacent(a, b) {
  const dx = Math.abs(column(a) - column(b));
  const dy = Math.abs(a[1] - b[1]);
  return (dy === 0 && dx === 1) || (dy === 1 && dx === 0.5);
}

export function districtCells(district) {
  const buildings = Array.isArray(district.buildings)
    ? district.buildings.map(({name,grid})=>[name,grid])
    : Object.entries(district.buildings);
  const settlements = district.settlements.map((grid, index) => ({
    number: index + 1,
    grid,
    near: buildings.filter(([, location]) => adjacent(grid, location)).map(([name]) => name)
  }));
  const places = buildings.map(([name, grid]) => ({name, grid}));
  const cells = [...settlements, ...places];
  const columns = cells.map(cell => column(cell.grid));
  const rows = cells.map(cell => cell.grid[1]);
  const left = Math.min(...columns);
  const top = Math.min(...rows);
  for (const cell of cells) {
    cell.col = 1 + 2 * (column(cell.grid) - left);
    cell.row = 1 + cell.grid[1] - top;
  }
  return {settlements, places, columns: 2 * (1 + Math.max(...columns) - left)};
}
