import { WIDTH, HEIGHT, LENGTH } from '@/constants/grid';

export default class Food extends Phaser.GameObjects.Image {
  /**
   * The food to be eaten by the snake.
   *
   * @param {Phaser.Scene} scene - The scene that owns this image.
   * @param {number} x - The horizontal coordinate relative to the scene viewport.
   * @param {number} y - The vertical coordinate relative to the scene viewport.
   */
  constructor(scene, x, y) {
    super(scene, x * LENGTH, y * LENGTH, 'food');
    this.setOrigin(0);
    scene.add.existing(this);
  }

  /**
   * Repositions the food in a random valid grid cell not occupied by the snake.
   *
   * @param {Snake} snake - The snake object.
   * @returns {boolean} true if food was placed successfully, false otherwise.
   */
  reposition(snake) {
    const grid = this._createGrid();
    snake.updateGrid(grid);

    const validLocations = this._findValidPositions(grid);

    if (validLocations.length === 0) {
      return false; // No available positions
    }

    const { x, y } = Phaser.Math.RND.pick(validLocations);
    this.setPosition(x * LENGTH, y * LENGTH);

    return true;
  }

  /**
   * Creates a 2D grid initialized with `true`.
   *
   * @private
   * @returns {boolean[][]}
   */
  _createGrid() {
    return Array.from({ length: HEIGHT }, () =>
      Array.from({ length: WIDTH }, () => true)
    );
  }

  /**
   * Filters valid positions for food placement from the grid.
   *
   * @private
   * @param {boolean[][]} grid
   * @returns {{x: number, y: number}[]}
   */
  _findValidPositions(grid) {
    const valid = [];

    for (let y = 0; y < HEIGHT; y++) {
      for (let x = 0; x < WIDTH; x++) {
        if (grid[y][x]) {
          valid.push({ x, y });
        }
      }
    }

    return valid;
  }
}
