import { NextApiRequest, NextApiResponse } from "next";

const questions = [
  { country: "France", capital: "Paris" },
  { country: "Italie", capital: "Rome" },
  { country: "Espagne", capital: "Madrid" },
  { country: "Brésil", capital: "Brasilia" },
  { country: "Japon", capital: "Tokyo" },
  { country: "Canada", capital: "Ottawa" },
  { country: "Australie", capital: "Canberra" },
  { country: "Égypte", capital: "Le Caire" },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const q = questions[Math.floor(Math.random() * questions.length)];
  const wrong = questions
    .filter((x) => x.capital !== q.capital)
    .sort(() => 0.5 - Math.random())
    .slice(0, 2)
    .map((x) => x.capital);

  const options = [q.capital, ...wrong].sort(() => 0.5 - Math.random());

  res.status(200).json({
    question: `Quelle est la capitale de ${q.country} ?`,
    options,
    answer: q.capital,
  });
}
