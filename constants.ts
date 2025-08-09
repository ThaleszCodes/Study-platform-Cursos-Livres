
import { Course } from './types';

export const FIRST_AID_COURSE: Course = {
  id: 'primeiros-socorros-01',
  title: 'Curso de Primeiros Socorros',
  slogan: 'Você pode salvar vidas!',
  description: 'Aprenda técnicas essenciais de primeiros socorros para atuar em situações de emergência. Este curso é fundamental para bombeiros civis, socorristas e qualquer pessoa que deseje estar preparada.',
  benefits: [
    'Certificado reconhecido',
    'Aulas práticas e teóricas',
    'Instrutores qualificados',
    'Acesso vitalício ao conteúdo',
  ],
  modules: [
    {
      id: 'm1',
      title: 'Módulo 1: Introdução e Avaliação da Cena',
      pages: [
        { pageNumber: 1, content: 'Página 1: Apresentação do curso, importância dos primeiros socorros e o que é o SUATE (Sistema Unificado de Atendimento a Traumas e Emergências).' },
        { pageNumber: 2, content: 'Página 2: Segurança em primeiro lugar. Como avaliar a segurança da cena antes de intervir para proteger a si mesmo, a vítima e os espectadores.' },
        { pageNumber: 3, content: 'Página 3: Biossegurança. Uso de EPIs (Equipamentos de Proteção Individual) como luvas, máscaras e óculos para evitar contaminação.' },
      ]
    },
    {
      id: 'm2',
      title: 'Módulo 2: Avaliação Primária da Vítima',
      pages: [
        { pageNumber: 4, content: 'Página 4: O mnemônico XABCDE do trauma. Visão geral da sequência de avaliação para identificar e tratar ameaças imediatas à vida.' },
        { pageNumber: 5, content: 'Página 5: X - Hemorragias Exsanguinantes. Como identificar e controlar sangramentos graves que podem levar à morte em minutos.' },
        { pageNumber: 6, content: 'Página 6: A - Vias Aéreas com Controle da Coluna Cervical. Técnicas para abrir as vias aéreas e imobilizar a coluna cervical.' },
      ]
    },
    {
      id: 'm3',
      title: 'Módulo 3: Suporte Básico de Vida (SBV)',
      pages: [
        { pageNumber: 7, content: 'Página 7: Reanimação Cardiopulmonar (RCP) em adultos. Protocolo completo, incluindo compressões torácicas e ventilações.' },
        { pageNumber: 8, content: 'Página 8: Uso do Desfibrilador Externo Automático (DEA). Passos para operar o DEA de forma segura e eficaz.' },
        { pageNumber: 9, content: 'Página 9: Obstrução de Vias Aéreas por Corpo Estranho (OVACE). Manobra de Heimlich em adultos, crianças e bebês.' },
      ],
    },
    {
      id: 'm4',
      title: 'Módulo 4: Ferimentos e Hemorragias',
      pages: [
        { pageNumber: 10, content: 'Página 10: Tipos de ferimentos (cortes, perfurações, lacerações) e como realizar a limpeza e curativos adequados.' },
        { pageNumber: 11, content: 'Página 11: Controle de hemorragias internas e externas. Técnicas de pressão direta, elevação do membro e aplicação de torniquete.' },
        { pageNumber: 12, content: 'Página 12: Estado de choque. Como identificar os sinais e sintomas do choque hipovolêmico e o que fazer enquanto o socorro não chega.' },
      ]
    },
  ],
};
