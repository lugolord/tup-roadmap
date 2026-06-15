export const courses = [
  {
    id: 1,
    name: "programacion i",
    status: "disponible",
    takenRequirements: [],
    passedRequirements: []
  },
  {
    id: 2,
    name: "arquitectura y sistemas operativos",
    status: "disponible",
    takenRequirements: [],
    passedRequirements: []
  },
  {
    id: 3,
    name: "matematica",
    status: "disponible",
    takenRequirements: [],
    passedRequirements: []
  },
  {
    id: 4,
    name: "organizacion empresarial",
    status: "disponible",
    takenRequirements: [],
    passedRequirements: []
  },
  {
    id: 5,
    name: "programacion ii",
    status: "bloqueado",
    takenRequirements: [
      { id: 1, name: "programacion i" },
      { id: 2, name: "arquitectura y sistemas operativos" }
    ],
    passedRequirements: []
  },
  {
    id: 6,
    name: "probabilidad y estadistica",
    status: "bloqueado",
    takenRequirements: [
      { id: 3, name: "matematica" }
    ],
    passedRequirements: []
  },
  {
    id: 7,
    name: "base de datos i",
    status: "bloqueado",
    takenRequirements: [
      { id: 1, name: "programacion i" },
      { id: 3, name: "matematica" }
    ],
    passedRequirements: []
  },
  {
    id: 8,
    name: "ingles i",
    status: "disponible",
    takenRequirements: [],
    passedRequirements: []
  },
  {
    id: 9,
    name: "programacion iii",
    status: "bloqueado",
    takenRequirements: [
      { id: 5, name: "programacion ii" },
      { id: 7, name: "base de datos i" }
    ],
    passedRequirements: [
      { id: 1, name: "programacion i" }
    ]
  },
  {
    id: 10,
    name: "base de datos ii",
    status: "bloqueado",
    takenRequirements: [
      { id: 7, name: "base de datos i" }
    ],
    passedRequirements: [
      { id: 1, name: "programacion i" }
    ]
  },
  {
    id: 11,
    name: "metodologias de sistemas i",
    status: "bloqueado",
    takenRequirements: [
      { id: 5, name: "programacion ii" },
      { id: 7, name: "base de datos i" }
    ],
    passedRequirements: [
      { id: 1, name: "programacion i" },
      { id: 4, name: "organizacion empresarial" }
    ]
  },
  {
    id: 12,
    name: "ingles ii",
    status: "bloqueado",
    takenRequirements: [
      { id: 8, name: "ingles i" }
    ],
    passedRequirements: []
  },
  {
    id: 13,
    name: "programacion iv",
    status: "bloqueado",
    takenRequirements: [
      { id: 9, name: "programacion iii" },
      { id: 10, name: "base de datos ii" },
      { id: 11, name: "metodologias de sistemas i" }
    ],
    passedRequirements: [
      { id: 5, name: "programacion ii" },
      { id: 7, name: "base de datos i" }
    ]
  },
  {
    id: 14,
    name: "metodologias de sistemas ii",
    status: "bloqueado",
    takenRequirements: [
      { id: 11, name: "metodologias de sistemas i" }
    ],
    passedRequirements: [
      { id: 4, name: "organizacion empresarial" }
    ]
  },
  {
    id: 15,
    name: "introduccion al analisis de datos",
    status: "bloqueado",
    takenRequirements: [
      { id: 10, name: "base de datos ii" }
    ],
    passedRequirements: [
      { id: 6, name: "probabilidad y estadistica" },
      { id: 7, name: "base de datos i" }
    ]
  },
  {
    id: 16,
    name: "legislacion",
    status: "bloqueado",
    takenRequirements: [
      { id: 7, name: "base de datos i" }
    ],
    passedRequirements: [
      { id: 4, name: "organizacion empresarial" }
    ]
  },
  {
    id: 17,
    name: "gestion de desarrollo de software",
    status: "bloqueado",
    takenRequirements: [
      { id: 9, name: "programacion iii" },
      { id: 10, name: "base de datos ii" }
    ],
    passedRequirements: [
      { id: 5, name: "programacion ii" },
      { id: 7, name: "base de datos i" }
    ]
  },
  {
    id: 18,
    name: "trabajo final integrador",
    status: "bloqueado",
    takenRequirements: [],
    passedRequirements: [
      { id: 1, name: "programacion i" },
      { id: 2, name: "arquitectura y sistemas operativos" },
      { id: 3, name: "matematica" },
      { id: 4, name: "organizacion empresarial" },
      { id: 5, name: "programacion ii" },
      { id: 6, name: "probabilidad y estadistica" },
      { id: 7, name: "base de datos i" },
      { id: 8, name: "ingles i" },
      { id: 9, name: "programacion iii" },
      { id: 10, name: "base de datos ii" },
      { id: 11, name: "metodologias de sistemas i" },
      { id: 12, name: "ingles ii" },
      { id: 13, name: "programacion iv" },
      { id: 14, name: "metodologias de sistemas ii" },
      { id: 15, name: "introduccion al analisis de datos" },
      { id: 16, name: "legislacion" },
      { id: 17, name: "gestion de desarrollo de software" }
    ]
  }
];
