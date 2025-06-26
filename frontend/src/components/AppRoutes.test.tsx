import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route } from 'react-router-dom';
import AppRoutes from './AppRoutes';
import getRoutes from './getRoutes';
import { baseCharacter } from './testUtils/testData';

jest.mock('./getRoutes');

const mockedGetRoutes = getRoutes as jest.MockedFunction<typeof getRoutes>;

describe('AppRoutes', () => {
  it('forwards props to getRoutes and renders returned routes', () => {
    mockedGetRoutes.mockReturnValue([
      <Route key="mock" path="/" element={<div>mock route</div>} />,
    ]);

    const props = {
      theme: 'dark' as const,
      characters: [baseCharacter],
      activeId: '1',
      addCharacter: jest.fn(),
      updateCharacter: jest.fn(),
      deleteCharacter: jest.fn(),
      setActiveId: jest.fn(),
    };

    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes {...props} />
      </MemoryRouter>,
    );

    expect(mockedGetRoutes).toHaveBeenCalledWith(
      props.theme,
      props.characters,
      props.activeId,
      props.addCharacter,
      props.updateCharacter,
      props.deleteCharacter,
      props.setActiveId,
    );

    expect(screen.getByText('mock route')).toBeInTheDocument();
  });
});
