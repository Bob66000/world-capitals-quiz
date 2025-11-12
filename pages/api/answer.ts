import { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const body = req.body || {};
  const clicked = body.buttonIndex || 0;

  // Ici, tu pourrais stocker les scores si tu voulais
  const isCorrect = clicked === 1; // pour tester, la bonne réponse est toujours le bouton 1

  res.setHeader("Content-Type", "text/html");
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head>
        <meta property="og:title" content="Quiz des capitales" />
        <meta property="og:image" content="https://world-capitals-quiz.vercel.app/api/og" />
        <meta name="fc:frame" content="vNext" />
        <meta name="fc:frame:image" content="https://world-capitals-quiz.vercel.app/api/og" />
        <meta name="fc:frame:post_url" content="https://world-capitals-quiz.vercel.app/api/answer" />
        <meta name="fc:frame:button:1" content="Suivante" />
      </head>
      <body>
        <h1>${isCorrect ? "✅ Bonne réponse !" : "❌ Mauvaise réponse"}</h1>
      </body>
    </html>
  `);
}
