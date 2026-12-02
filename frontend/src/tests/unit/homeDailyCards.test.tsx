import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { ChurchHome } from '../../features/home/pages/ChurchHome';
import { api } from '../../shared/services/api';

vi.mock('../../shared/services/api', () => ({
  api: { get: vi.fn() },
}));

describe('Cards do dia na página inicial', () => {
  beforeEach(() => {
    vi.mocked(api.get).mockReset();
  });

  it('mostra o refrão e sua referência junto ao nome e à festa do santo retornado pela API', async () => {
    vi.mocked(api.get)
      .mockResolvedValueOnce({
        data: {
          liturgia: 'Celebração de teste',
          salmo: { refrao: 'O Senhor é meu pastor.', referencia: 'Sl 22' },
        },
      })
      .mockResolvedValueOnce({
        data: { id: 9999, nome: 'Santa Cecília', diaFesta: '22 de novembro' },
      });

    render(
      <MemoryRouter>
        <ChurchHome />
      </MemoryRouter>
    );

    const liturgia = await screen.findByRole('link', { name: /O Senhor é meu pastor/ });
    expect(within(liturgia).getByText('Refrão do salmo · Sl 22')).toBeInTheDocument();
    const santo = await screen.findByRole('link', { name: /Santa Cecília/ });
    expect(within(santo).getByText('22 de novembro')).toBeInTheDocument();
    expect(api.get).toHaveBeenCalledWith('/liturgia/hoje');
    expect(api.get).toHaveBeenCalledWith('/santos/hoje');
    expect(api.get).not.toHaveBeenCalledWith('/santos');
  });

  it('informa dados indisponíveis sem exibir uma frase ou um santo fixo', async () => {
    vi.mocked(api.get).mockResolvedValue({ data: null });

    render(
      <MemoryRouter>
        <ChurchHome />
      </MemoryRouter>
    );

    expect(
      await screen.findByText('O refrão do salmo está indisponível no momento.')
    ).toBeInTheDocument();
    expect(
      await screen.findByText('O santo do dia está indisponível no momento.')
    ).toBeInTheDocument();
    expect(screen.queryByText('São José')).not.toBeInTheDocument();
  });

  it('indica carregamento enquanto as respostas estão pendentes', () => {
    vi.mocked(api.get).mockImplementation(() => new Promise(() => {}));

    render(
      <MemoryRouter>
        <ChurchHome />
      </MemoryRouter>
    );

    expect(screen.getByRole('link', { name: /Carregando a liturgia/ })).toHaveAttribute(
      'aria-busy',
      'true'
    );
    expect(screen.getByRole('link', { name: /Carregando o santo/ })).toHaveAttribute(
      'aria-busy',
      'true'
    );
  });
});
