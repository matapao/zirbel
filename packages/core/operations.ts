// What a proposal's operations do to a revision's content.
import type { FullRevision, Operation } from '../sdk/contracts.ts';
import { ZirbelError } from './errors.ts';

export function applyOperations(base: Pick<FullRevision, 'assets' | 'game'>, operations: Operation[]) {
  let game = base.game;
  const assets = new Map(base.assets.map((asset) => [asset.id, asset]));
  for (const operation of operations) {
    switch (operation.op) {
      case 'writeGame':
        // Only a game with its files replaces a folder game: one document alone would drop them.
        if (game?.files && !operation.game.files)
          throw new ZirbelError(
            422,
            'This game is a folder of files, which this change would drop. Change it in a harness turn, or import a new build.',
          );
        game = operation.game;
        break;
      case 'addAsset':
        if (assets.has(operation.asset.id)) throw new ZirbelError(409, 'An asset already uses that ID.');
        assets.set(operation.asset.id, operation.asset);
        break;
      case 'removeAsset':
        if (!assets.delete(operation.id)) throw new ZirbelError(409, 'The target asset is missing.');
        break;
    }
  }
  if (assets.size > 80) throw new ZirbelError(400, 'A project can reference up to 80 assets.');
  return { game, assets: [...assets.values()] };
}
