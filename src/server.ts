import fastify from "fastify";
import cors from "@fastify/cors";
import { METHODS } from "http";
// config server
const server = fastify({ logger:false });
server.register(cors, { origin: "*"});
const teams = [
  {
    "id": 1,
    "name": "Oracle Red Bull Racing",
    "origem": "Milton Keynes, Reino Unido"
  },
  {
    "id": 2,
    "name": "Mercedes-AMG PETRONAS F1 Team",
    "origem": "Brackley, Reino Unido"
  },
  {
    "id": 3,
    "name": "Scuderia Ferrari HP",
    "origem": "Maranello, Itália"
  },
  {
    "id": 4,
    "name": "McLaren Formula 1 Team",
    "origem": "Woking, Reino Unido"
  },
  {
    "id": 5,
    "name": "Aston Martin Aramco F1 Team",
    "origem": "Silverstone, Reino Unido"
  },
  {
    "id": 6,
    "name": "BWT Alpine F1 Team",
    "origem": "Enstone, Reino Unido"
  },
  {
    "id": 7,
    "name": "Williams Racing",
    "origem": "Grove, Reino Unido"
  },
  {
    "id": 8,
    "name": "Visa Cash App RB F1 Team",
    "origem": "Faenza, Itália"
  },
  {
    "id": 9,
    "name": "Stake F1 Team Kick Sauber",
    "origem": "Hinwil, Suíça"
  },
  {
    "id": 10,
    "name": "MoneyGram Haas F1 Team",
    "origem": "Kannapolis, EUA / Banbury, Reino Unido"
  }
];
const drivers = [
  {
    "id": 101,
    "piloto": "Max Verstappen",
    "team_id": 1 // Oracle Red Bull Racing
  },
  {
    "id": 102,
    "piloto": "Liam Lawson",
    "team_id": 1 // Oracle Red Bull Racing (Novo)
  },
  {
    "id": 201,
    "piloto": "George Russell",
    "team_id": 2 // Mercedes-AMG PETRONAS F1 Team
  },
  {
    "id": 202,
    "piloto": "Andrea Kimi Antonelli",
    "team_id": 2 // Mercedes-AMG PETRONAS F1 Team (Novo)
  },
  {
    "id": 301,
    "piloto": "Charles Leclerc",
    "team_id": 3 // Scuderia Ferrari HP
  },
  {
    "id": 302,
    "piloto": "Lewis Hamilton",
    "team_id": 3 // Scuderia Ferrari HP (Novo time)
  },
  {
    "id": 401,
    "piloto": "Lando Norris",
    "team_id": 4 // McLaren Formula 1 Team
  },
  {
    "id": 402,
    "piloto": "Oscar Piastri",
    "team_id": 4 // McLaren Formula 1 Team
  },
  {
    "id": 501,
    "piloto": "Fernando Alonso",
    "team_id": 5 // Aston Martin Aramco F1 Team
  },
  {
    "id": 502,
    "piloto": "Lance Stroll",
    "team_id": 5 // Aston Martin Aramco F1 Team
  },
  {
    "id": 601,
    "piloto": "Pierre Gasly",
    "team_id": 6 // BWT Alpine F1 Team
  },
  {
    "id": 602,
    "piloto": "Jack Doohan",
    "team_id": 6 // BWT Alpine F1 Team (Novo)
  },
  {
    "id": 701,
    "piloto": "Alexander Albon",
    "team_id": 7 // Williams Racing
  },
  {
    "id": 702,
    "piloto": "Carlos Sainz",
    "team_id": 7 // Williams Racing (Novo time)
  },
  {
    "id": 801,
    "piloto": "Yuki Tsunoda",
    "team_id": 8 // Racing Bulls (RB)
  },
  {
    "id": 802,
    "piloto": "Isack Hadjar",
    "team_id": 8 // Racing Bulls (RB) (Novo)
  },
  {
    "id": 901,
    "piloto": "Nico Hülkenberg",
    "team_id": 9 // Kick Sauber (Novo time)
  },
  {
    "id": 902,
    "piloto": "Gabriel Bortoleto",
    "team_id": 9 // Kick Sauber (Novo e Brasileiro!)
  },
  {
    "id": 1001,
    "piloto": "Esteban Ocon",
    "team_id": 10 // MoneyGram Haas F1 Team (Novo time)
  },
  {
    "id": 1002,
    "piloto": "Oliver Bearman",
    "team_id": 10 // MoneyGram Haas F1 Team (Novo)
  }
];

// routes
server.get("/teams", async(req,res)=>{
    res.type("application/json").code(200);
    return teams;
});
server.get("/drivers", async(req,res) => {
    res.type("application/json").code(200);
    return drivers;
});
interface driveParam{
    id:string
}
server.get<{Params:driveParam}>('/driver/:id', async (req, res ) => 
{
    const id = parseInt(req.params.id);
    const driver = drivers.find(d => d.id === id);

    if (!driver)
    {
        res.type("application/json").code(404);
        return {message: "Driver not found"}
    } else {
        res.type("application/json").code(200);
        return {driver};
    }
})

// start server
server.listen({ port: process.env.PORT}, () => {
    console.log('Up end running');
});