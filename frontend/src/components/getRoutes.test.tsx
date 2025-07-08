import getRoutes from './getRoutes';
import CharactersPage from './CharactersPage';
import CreatePage from './CreatePage';
import RulesPage from './RulesPage';
import SpellsPage from './SpellsPage';
import ImprovementsPage from './ImprovementsPage';
import ItemsPage from './ItemsPage';
import ClassesPage from './ClassesPage';
import NotFoundPage from './NotFoundPage';
import { baseCharacter } from './testUtils/testData';

describe('getRoutes', () => {
  const add = jest.fn();
  const update = jest.fn();
  const del = jest.fn();
  const set = jest.fn();

  const routes = getRoutes('dark', [baseCharacter], '1', add, update, del, set);

  it('creates expected paths', () => {
    const paths = routes.map((r) => r.props.path);
    expect(paths).toEqual([
      '/',
      '/create',
      '/rules',
      '/spells',
      '/improvements',
      '/items',
      '/classes',
      '*',
    ]);
  });

  it('forwards props to CharactersPage', () => {
    const home = routes[0];
    const props = home.props.element.props;
    expect(home.props.element.type).toBe(CharactersPage);
    expect(props.characters).toEqual([baseCharacter]);
    expect(props.activeId).toBe('1');
    expect(props.onSelect).toBe(set);
    expect(props.onUpdate).toBe(update);
    expect(props.onDelete).toBe(del);
    expect(props.theme).toBe('dark');
  });

  it('forwards props to CreatePage', () => {
    const create = routes[1];
    const props = create.props.element.props;
    expect(create.props.element.type).toBe(CreatePage);
    expect(props.onCreate).toBe(add);
    expect(props.theme).toBe('dark');
  });

  it('uses correct components for remaining routes', () => {
    expect(routes[2].props.element.type).toBe(RulesPage);
    expect(routes[3].props.element.type).toBe(SpellsPage);
    expect(routes[4].props.element.type).toBe(ImprovementsPage);
    expect(routes[5].props.element.type).toBe(ItemsPage);
    expect(routes[6].props.element.type).toBe(ClassesPage);
    expect(routes[7].props.element.type).toBe(NotFoundPage);
    for (let i = 2; i < routes.length; i++) {
      expect(routes[i].props.element.props.theme).toBe('dark');
    }
  });
});
