export const data = [
  {
    name: "Mon",
    uv: 4000,
    pv: 2400,
    amt: 2400,
    avg: 2933,
  },
  {
    name: "Tue",
    uv: 3000,
    pv: 1398,
    amt: 2210,
    avg: 2202,
  },
  {
    name: "Wed",
    uv: 2000,
    pv: 9800,
    amt: 2290,
    avg: 4696,
  },
  {
    name: "Thu",
    uv: 2780,
    pv: 3908,
    amt: 2000,
    avg: 2896,
  },
  {
    name: "Fri",
    uv: 1890,
    pv: 4800,
    amt: 2181,
    avg: 2957,
  },
  {
    name: "Sat",
    uv: 2390,
    pv: 3800,
    amt: 2500,
    avg: 2896,
  },
  {
    name: "Sun",
    uv: 3490,
    pv: 4300,
    amt: 2100,
    avg: 3296,
  },
];

export const fiveLinesData = [
  {
    name: "00:00",
    Electric_Grid: 100,
    EV_Chargers: 100,
    Solar_Panels: 100,
    xStorage: 80,
    Other_Loads: 60,
  },
  {
    name: "02:00",
    Electric_Grid: 100,
    EV_Chargers: 100,
    Solar_Panels: 100,
    xStorage: 82,
    Other_Loads: 62,
  },
  {
    name: "04:00",
    Electric_Grid: 100,
    EV_Chargers: 100,
    Solar_Panels: 100,
    xStorage: 85,
    Other_Loads: 65,
  },
  {
    name: "06:00",
    Electric_Grid: 105,
    EV_Chargers: 98,
    Solar_Panels: 105,
    xStorage: 90,
    Other_Loads: 70,
  },
  {
    name: "08:00",
    Electric_Grid: 150,
    EV_Chargers: 95,
    Solar_Panels: 120,
    xStorage: 95,
    Other_Loads: 75,
  },
  {
    name: "10:00",
    Electric_Grid: 165,
    EV_Chargers: 90,
    Solar_Panels: 135,
    xStorage: 100,
    Other_Loads: 80,
  },
  {
    name: "12:00",
    Electric_Grid: 140,
    EV_Chargers: 85,
    Solar_Panels: 150,
    xStorage: 110,
    Other_Loads: 90,
  },
  {
    name: "14:00",
    Electric_Grid: 195,
    EV_Chargers: 10,
    Solar_Panels: 150,
    xStorage: 120,
    Other_Loads: 100,
  },
  {
    name: "16:00",
    Electric_Grid: 180,
    EV_Chargers: 60,
    Solar_Panels: 160,
    xStorage: 115,
    Other_Loads: 95,
  },
  {
    name: "18:00",
    Electric_Grid: 150,
    EV_Chargers: 80,
    Solar_Panels: 150,
    xStorage: 100,
    Other_Loads: 85,
  },
  {
    name: "20:00",
    Electric_Grid: 160,
    EV_Chargers: 90,
    Solar_Panels: 140,
    xStorage: 95,
    Other_Loads: 80,
  },
  {
    name: "22:00",
    Electric_Grid: 150,
    EV_Chargers: 95,
    Solar_Panels: 120,
    xStorage: 90,
    Other_Loads: 75,
  },
  {
    name: "24:00",
    Electric_Grid: 110,
    EV_Chargers: 100,
    Solar_Panels: 100,
    xStorage: 85,
    Other_Loads: 70,
  },
];

export const predictiveData = [
  {
    id: "12345678-1234-1234-0000-123456789001",
      name: "Electric_Grid",
      measured: [
        {
          x: 0,
          y: 100,
        },
        {
          x: 2,
          y: 100,
        },
        {
          x: 4,
          y: 100,
        },
        {
          x: 6,
          y: 105,
        },
        {
          x: 8,
          y: 150,
        },
        {
          x: 10,
          y: 165,
        },
        {
          x: 12,
          y: 140,
        },
        {
          x: 14,
          y: 195,
        },
        {
          x: 16,
          y: 180,
        },{
          x: 18,
          y: 150,
        },
      ],
      forecast: [
        {
          x: 18,
          y: 150,
        },
        {
          x: 20,
          y: 165,
        },
        {
          x: 22,
          y: 150,
        },
        {
          x: 24,
          y: 110,
        },
      ],
    },
    {
      id: "12345678-1234-1234-0000-123456789002",
      name: "EV_Chargers",
      measured: [
        {
          x: 0,
          y: 100,
        },
        {
          x: 2,
          y: 110,
        },
        {
          x: 4,
          y: 100,
        },
        {
          x: 6,
          y: 98,
        },
        {
          x: 8,
          y: 95,
        },
        {
          x: 10,
          y: 90,
        },
        {
          x: 12,
          y: 85,
        },
        {
          x: 14,
          y: 10,
        },
        {
          x: 16,
          y: 60,
        },
        {
          x: 18,
          y: 80,
        },
      ],
      forecast: [
        {
          x: 18,
          y: 80,
        },
        {
          x: 20,
          y: 90,
        },
        {
          x: 22,
          y: 95,
        },
        {
          x: 24,
          y: 100,
        },
      ],
    },
    {
      id: "12345678-1234-1234-0000-123456789003",
      name: "Solar_Panels",
      measured: [
        {
          x: 0,
          y: 100,
        },
        {
          x: 2,
          y: 100,
        },
        {
          x: 4,
          y: 100,
        },
        {
          x: 6,
          y: 105,
        },
        {
          x: 8,
          y: 120,
        },
        {
          x: 10,
          y: 135,
        },
        {
          x: 12,
          y: 150,
        },
        {
          x: 14,
          y: 150,
        },
        {
          x: 16,
          y: 160,
        },
        {
          x: 18,
          y: 150,
        },
      ],
      forecast: [
        {
          x: 18,
          y: 150,
        },
        {
          x: 20,
          y: 140,
        },
        {
          x: 22,
          y: 120,
        },
        {
          x: 24,
          y: 100,
        },
      ],
    },
    {
      id: "12345678-1234-1234-0000-123456789004",
      name: "xStorage",
      measured: [
        {
          x: 0,
          y: 80,
        },
        {
          x: 2,
          y: 82,
        },
        {
          x: 4,
          y: 85,
        },
        {
          x: 6,
          y: 90,
        },
        {
          x: 8,
          y: 95,
        },
        {
          x: 10,
          y: 100,
        },
        {
          x: 12,
          y: 110,
        },
        {
          x: 14,
          y: 120,
        },
        {
          x: 16,
          y: 115,
        },
        {
          x: 18,
          y: 100,
        },
      ],
      forecast: [
        {
          x: 18,
          y: 100,
        },
        {
          x: 20,
          y: 95,
        },
        {
          x: 22,
          y: 90,
        },
        {
          x: 24,
          y: 85,
        },
      ],
    },
    {
      id: "12345678-1234-1234-0000-123456789005",
      name: "Other_Loads",
      measured: [
        {
          x: 0,
          y: 60,
        },
        {
          x: 2,
          y: 62,
        },
        {
          x: 4,
          y: 65,
        },
        {
          x: 6,
          y: 70,
        },
        {
          x: 8,
          y: 75,
        },
        {
          x: 10,
          y: 80,
        },
        {
          x: 12,
          y: 90,
        },
        {
          x: 14,
          y: 100,
        },
        {
          x: 16,
          y: 95,
        },
        {
          x: 18,
          y: 85,
        },
      ],
      forecast: [
        {
          x: 18,
          y: 85,
        },
        {
          x: 20,
          y: 80,
        },
        {
          x: 22,
          y: 75,
        },
        {
          x: 24,
          y: 70,
        },
      ],
    },
]
